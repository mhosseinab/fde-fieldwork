const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../dist/workflow-labs.js');
const data = require('../dist/lab-data.js');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const clone = value => JSON.parse(JSON.stringify(value));

test('CSV extraction preserves row labels and original multiline spans', () => {
  const record={doc_id:'d',version:1,path:'source.csv'};
  const result=W.extract(record,'Service,Description\nExpress,"First line\nSecond line"\n');
  assert.equal(result.length,1);
  assert.match(result[0].text,/Service: Express/);
  assert.match(result[0].text,/Description: First line\nSecond line/);
  assert.equal(result[0].line_start,2);
  assert.equal(result[0].line_end,3);
  assert.throws(()=>W.extract(record,'A,B\nonly-one\n'),/header/);
});

test('paragraph deduplication retains source text and stable line locations',()=>{
  const record={doc_id:'d',version:2,path:'source.md'};
  const text='# Policy\n\nReturn within 14 days.\n\nReturn within 14 days.\n';
  const result=W.extract(record,text);
  assert.equal(result.length,1);
  assert.equal(result[0].line_start,3);
  assert.equal(result[0].line_end,3);
  assert.equal(result[0].text,'Return within 14 days.');
  assert.equal(W.extract(record,text,{dedupe:false}).length,2);
});

test('ingestion excludes unapproved, retired and withdrawn sources',()=>{
  const index=W.ingest(data);
  assert.equal(index.revision,1);
  for(const id of ['returns-draft','returns-v1','revoked'])assert.ok(index.excluded.includes(id));
  assert.ok(index.selected.includes('returns-v2'));
  assert.ok(index.passages.some(p=>p.path.endsWith('.csv')&&/service:/i.test(p.text)));
});

test('same-version conflicts fail rather than choosing an arbitrary document',()=>{
  const copy=clone(data),original=copy.manifest.find(d=>d.doc_id==='returns-v2');
  copy.manifest.push({...original,doc_id:'conflict'});
  assert.throws(()=>W.ingest(copy),/Conflicting/);
});

test('revoking newest version does not resurrect older approved version',()=>{
  const copy=clone(data);
  copy.manifest.find(d=>d.doc_id==='returns-v1').status='approved';
  const index=W.ingest(copy,{revoked:['returns-v2']});
  assert.ok(!index.passages.some(p=>p.source_id==='returns'));
});

test('scope is applied before ranking and excludes other tenant and finance data',()=>{
  const index=W.ingest(data);
  const result=W.rank(index,'finance adjustment EUR 200 F-17',{tenant:'northstar',role:'support'});
  assert.ok(result.passages.every(p=>p.tenant==='northstar'&&p.allowed_roles.includes('support')));
  assert.ok(!result.passages.some(p=>p.doc_id==='finance-internal'||p.doc_id==='other-tenant'));
  assert.ok(W.rank(index,'finance adjustment EUR 200',{tenant:'northstar',role:'finance'}).passages.some(p=>p.doc_id==='finance-internal'));
  assert.equal(W.rank(index,'return',{tenant:'unknown',role:'support'}).passages.length,0);
});

test('normalization handles Arabic/Persian script and digits without changing source text',()=>{
  assert.equal(W.normalize('روز كاري ۱۴'),W.normalize('روز کاری 14'));
  const index=W.ingest(data),query='ارسال سريع داخل كشور چند روز كاري طول مي‌كشد؟';
  const result=W.rank(index,query,{method:'bm25'});
  assert.ok(result.passages.some(p=>p.doc_id==='delivery-fa'));
  assert.ok(index.passages.some(p=>/[۰-۹]/.test(p.text)));
});

test('unsupported terms yield an abstention and never an automatically approved draft',()=>{
  const output=W.draft(W.ingest(data),'zoological nebula',{method:'bm25'});
  assert.equal(output.status,'abstained');
  assert.deepEqual(output.citations,[]);
  const supported=W.draft(W.ingest(data),'domestic Express delivery');
  assert.equal(supported.status,'needs_review');
  assert.ok(supported.citations.every(p=>supported.text.includes(p.text)));
});

test('citation validation blocks a pending draft after source revocation and replacement',()=>{
  const index=W.ingest(data),output=W.draft(index,'domestic Express delivery');
  assert.equal(W.canReview(output,index),true);
  const affected=[...new Set(output.citations.map(p=>p.doc_id))];
  const changed=W.ingest(data,{revoked:affected,revision:1});
  assert.equal(changed.revision,2);
  assert.equal(W.canReview(output,changed),false);
  assert.equal(W.canReview(output,index,{tenant:'harbour',role:'support'}),false);
  assert.equal(W.canReview({...output,status:'approved'},index),false);
});

test('same-version local edits invalidate the old citation and affect actual generated output',()=>{
  const index=W.ingest(data),output=W.draft(index,'domestic Express delivery');
  const first=output.citations[0],source=data.manifest.find(d=>d.doc_id===first.doc_id);
  const edited=W.ingest(data,{edits:{[source.doc_id]:data.documents[source.path].replace(/Express/g,'Priority')},revision:1});
  assert.equal(W.canReview(output,edited),false);
  const next=W.draft(edited,'domestic Priority delivery');
  assert.match(next.text,/Priority/);
});

test('development evaluation computes actual outputs and blocks unsupported topical drafts',()=>{
  const report=W.evaluate(W.ingest(data),data.cases,{split:'dev',method:'bm25'});
  const count=data.cases.filter(c=>c.split==='dev').length;
  assert.equal(report.metrics.cases,count);
  assert.equal(report.outcomes.length,count);
  assert.equal(report.metrics.policyViolations,0);
  assert.ok(report.metrics.unsupportedDrafts>0);
  assert.equal(report.gate,'blocked');
  assert.ok(report.failed.includes('abstention'));
  assert.equal(report.metrics.answerable+report.metrics.unsupported,count);
  assert.ok(report.outcomes.every(c=>Array.isArray(c.output.passages)&&typeof c.output.text==='string'));
});

test('corpus edits change evaluation results rather than displaying fixed labels',()=>{
  const index=W.ingest(data),before=W.evaluate(index,data.cases,{split:'dev'});
  const revoked=data.manifest.map(d=>d.doc_id),empty=W.ingest(data,{revoked});
  const after=W.evaluate(empty,data.cases,{split:'dev'});
  assert.ok(before.metrics.evidenceHit>after.metrics.evidenceHit);
  assert.equal(after.metrics.evidenceHit,0);
  assert.equal(after.metrics.coverage,0);
  assert.equal(after.metrics.abstention,1);
  assert.equal(after.gate,'blocked');
});

test('missing expected factual content blocks the gate even when the expected source is cited',()=>{
  const index=W.ingest(data);
  const cases=[{id:'D-wording',query:'domestic Express delivery',tenant:'northstar',role:'support',answerable:true,expected_source_ids:['delivery-table'],expected_terms:['unavailable factual statement'],split:'dev'},
    {id:'D-abstain',query:'zoological nebula',tenant:'northstar',role:'support',answerable:false,expected_source_ids:[],expected_terms:[],split:'dev'}];
  const report=W.evaluate(index,cases);
  assert.equal(report.metrics.evidenceHit,1);
  assert.equal(report.metrics.citedEvidence,1);
  assert.equal(report.metrics.abstention,1);
  assert.equal(report.metrics.proxy,.5);
  assert.equal(report.gate,'blocked');
  assert.ok(report.failed.includes('proxy'));
});

test('holdout execution requires exposure acknowledgment',()=>{
  const index=W.ingest(data);
  assert.throws(()=>W.evaluate(index,data.cases,{split:'holdout'}),/Acknowledge/);
  // Use an independent test fixture, not the educational held-out dataset.
  const cases=[{id:'H-fixture',query:'nothing-matches-zoological',tenant:'northstar',role:'support',answerable:false,expected_source_ids:[],expected_terms:[],split:'holdout'}];
  const report=W.evaluate(index,cases,{split:'holdout',exposed:true});
  assert.equal(report.holdoutExposed,true);
  assert.equal(report.metrics.evidenceHit,null);
  assert.ok(report.failed.includes('evidenceHit'));
});

test('switching to the original exercise preserves expanded workflow state and vice versa',()=>{
  let originalContext,lastSaved;
  const buttons=[];
  const tabs={append:button=>buttons.push(button),querySelectorAll:()=>buttons};
  const host={innerHTML:''};
  const container={innerHTML:'',querySelector:selector=>selector==='.workflow-tabs'?tabs:host};
  const document={createElement:()=>({dataset:{},events:{},setAttribute(){},addEventListener(event,fn){this.events[event]=fn;}})};
  const fixture={document,window:{FDELabs:{catalog:[{id:'retrieval'}],mount:(target,id,context)=>{originalContext=context;}}}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/workflow-labs.js'),'utf8'),fixture);
  fixture.window.FDELabs.mount(container,'retrieval',{lang:'en',values:{query:'old original question',workflow:{view:'original',query:'advanced draft question',counts:{drafts:4}}},save:next=>{lastSaved=next;}});
  originalContext.save({query:'updated original question',ran:true});
  assert.equal(lastSaved.workflow.query,'advanced draft question');
  assert.equal(lastSaved.workflow.counts.drafts,4);
  buttons[0].events.click();
  assert.equal(lastSaved.query,'updated original question');
  assert.equal(lastSaved.workflow.view,'workflow');
  buttons[1].events.click();
  assert.equal(originalContext.values.workflow.query,'advanced draft question');
  assert.equal(originalContext.values.query,'updated original question');
});
