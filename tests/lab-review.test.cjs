'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const review=require('../dist/lab-review.js');
const time='2026-12-23T12:00:00.000Z';
const later='2026-12-23T12:01:00.000Z';
const evidence=id=>({kind:'simulation',lab:id,recordedAt:time,configuration:{},result:{}});
function completed(id='retrieval') {
  const r=review.blank(id);
  r.prediction='A table without headers will lose the unit.';
  r.reasoning='Source S02 row 4 changed; compared the displayed cited passage.';
  r.transfer='Ask which model and period apply before combining the sources.';
  for(const criterion of review.catalog[id].criteria)r.ratings[criterion.id]={level:'adequate',evidence:'Observed passage S02:4; its header supplies the unit.'};
  return r;
}

test('seven labs have two complete bilingual anchored criteria and a new scenario',()=>{
  assert.deepEqual(Object.keys(review.catalog).sort(),['integration','retrieval','evaluation','economics','value','deployment','incident'].sort());
  const transferTitles=new Set();
  for(const [id,data]of Object.entries(review.catalog)){
    assert.equal(data.criteria.length,2,id);
    assert.equal(new Set(data.criteria.map(c=>c.id)).size,2);
    for(const field of [data.title,data.predictionPrompt,data.reasoningPrompt,data.transfer.title,data.transfer.prompt,data.transfer.workedAnswer,...data.transfer.constraints])assert.ok(field.en&&field.fa,id);
    for(const c of data.criteria)for(const key of ['title','weak','adequate','strong'])assert.ok(c[key].en&&c[key].fa,id+' '+key);
    assert.ok(!transferTitles.has(data.transfer.title.en));transferTitles.add(data.transfer.title.en);
  }
});

test('review requires a saved same-lab simulation even when writing is filled',()=>{
  const r=completed();
  assert.equal(review.readiness('retrieval',r,null).ready,false);
  assert.deepEqual(review.readiness('retrieval',r,evidence('value')).issues,['simulation']);
  assert.equal(review.readiness('retrieval',r,{...evidence('retrieval'),kind:'real-deployment'}).ready,false);
  assert.equal(review.readiness('retrieval',r,evidence('retrieval')).ready,true);
  assert.equal(review.readiness('retrieval',r,evidence('retrieval')).recorded,false);
});

test('weak or unsubstantiated ratings remain drafts',()=>{
  const r=completed();const criterion=review.catalog.retrieval.criteria[0].id;
  r.ratings[criterion].level='weak';
  assert.ok(review.readiness('retrieval',r,evidence('retrieval')).issues.includes('rating:'+criterion));
  r.ratings[criterion].level='strong';r.ratings[criterion].evidence='   ';
  assert.ok(review.readiness('retrieval',r,evidence('retrieval')).issues.includes('evidence:'+criterion));
});

test('blank reasoning, prediction and transfer cannot record a review',()=>{
  for(const field of ['prediction','reasoning','transfer']){
    const r=completed();r[field]=' \n ';
    assert.ok(review.readiness('retrieval',r,evidence('retrieval')).issues.includes(field));
  }
});

test('peer review requires a named or agreed reviewer identifier',()=>{
  const r=completed();r.reviewMode='peer';
  assert.ok(review.readiness('retrieval',r,evidence('retrieval')).issues.includes('reviewer'));
  r.reviewer='Peer A';
  assert.equal(review.readiness('retrieval',r,evidence('retrieval')).ready,true);
});

test('a recorded review is tied to exactly the saved simulation version',()=>{
  const r=completed();r.reviewedAt=later;r.evidenceRecordedAt=time;
  assert.equal(review.readiness('retrieval',r,evidence('retrieval')).recorded,true);
  const changed=review.readiness('retrieval',r,{...evidence('retrieval'),recordedAt:later});
  assert.equal(changed.stale,true);assert.equal(changed.recorded,false);assert.equal(changed.ready,true);
  assert.equal(review.readiness('retrieval',r,null).stale,true);
});

test('the review function checks form requirements and does not pretend to judge text meaning',()=>{
  const r=completed();r.reasoning='x';
  assert.equal(review.readiness('retrieval',r,evidence('retrieval')).ready,true);
  // This is intentional: no fabricated NLP or semantic grading.
  assert.ok(review.toMarkdown('retrieval',r).includes('not automatically graded'));
});

test('serialization bounds text and rejects unknown data, rating levels and fake timestamps',()=>{
  const raw={...completed(),prediction:'x'.repeat(11000),reviewer:'r'.repeat(250),reviewedAt:'tomorrow',evidenceRecordedAt:'not-a-date',revealed:true,extra:'discard'};
  const first=review.catalog.retrieval.criteria[0].id;raw.ratings[first]={level:'certified',evidence:'e'.repeat(6000)};raw.ratings.extra={level:'strong'};
  const r=review.serialize('retrieval',raw);
  assert.equal(r.prediction.length,10000);assert.equal(r.reviewer.length,200);
  assert.equal(r.ratings[first].evidence.length,5000);assert.equal(r.ratings[first].level,'');
  assert.equal(r.reviewedAt,'');assert.equal(r.evidenceRecordedAt,'');
  assert.equal(Object.hasOwn(r,'extra'),false);assert.equal(Object.hasOwn(r.ratings,'extra'),false);
});

test('worked comparison cannot remain revealed when its answer is absent',()=>{
  assert.equal(review.serialize('retrieval',{revealed:true,transfer:' '}).revealed,false);
  assert.equal(review.serialize('retrieval',{revealed:true,transfer:'My answer'}).revealed,true);
});

test('markdown keeps the learner text, review type and evidence link without certification',()=>{
  const r=completed('incident');r.reviewMode='peer';r.reviewer='بازبین ۱';r.reviewedAt=later;r.evidenceRecordedAt=time;r.revealed=true;
  const md=review.toMarkdown('incident',r,'fa');
  assert.ok(md.includes('بازبین ۱'));assert.ok(md.includes(time));assert.ok(md.includes(r.reasoning));
  assert.ok(md.includes('متن به‌صورت خودکار نمره‌گذاری نشده'));
  assert.ok(md.includes('دیدن پاسخ نمونه: بله'));
  assert.ok(!md.includes('گواهی آمادگی'));
});

test('unknown lab IDs and inherited rating keys cannot enter saved review state',()=>{
  assert.throws(()=>review.blank('constructor'));
  assert.throws(()=>review.serialize('unknown',{}));
  const first=review.catalog.retrieval.criteria[0].id;
  const inherited=Object.create({[first]:{level:'strong',evidence:'inherited'}});
  const r=review.serialize('retrieval',{ratings:inherited});
  assert.equal(r.ratings[first].level,'');
});
