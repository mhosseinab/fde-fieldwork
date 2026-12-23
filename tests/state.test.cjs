const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {defaults,validate}=require('../dist/state.js');
const fixture={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/course.js'),'utf8'),fixture);
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/extras.js'),'utf8'),fixture);
const context={lessons:JSON.parse(JSON.stringify(fixture.window.FDE_COURSE.modules.flatMap(m=>m.lessons))),extras:JSON.parse(JSON.stringify(fixture.window.FDE_EXTRAS))};
test('a normal learning backup round-trips without losing reflections',()=>{
 const raw=defaults();
 raw.practice['m1-l1']='A learner reflection with an explicit proposed customer outcome.';
 raw.answers['m1-l1']={index:0,correct:true,attempts:2,missed:true};
 raw.completed['m1-l1']='2026-12-23T12:00:00.000Z';
 raw.checks['m1-l1']=[0,1,2];
 raw.notebook.scope__problem='The support workflow needs evidence.';
 const restored=validate(raw,context);
 assert.deepEqual(restored,raw);
});
test('a completed timer remains at zero after restore',()=>{
 const raw=defaults();raw.interview.remaining=0;
 assert.equal(validate(raw,context).interview.remaining,0);
});
test('an expired running timer restores as finished',()=>{
 const raw=defaults();raw.interview.running=true;raw.interview.deadline=Date.now()-1000;
 const got=validate(raw,context).interview;
 assert.equal(got.remaining,0);assert.equal(got.running,false);assert.equal(got.deadline,null);
});
test('a missing deadline cannot create a timer that runs forever',()=>{
 const raw=defaults();raw.interview.running=true;raw.interview.remaining=500;
 const got=validate(raw,context).interview;
 assert.equal(got.running,false);assert.equal(got.remaining,500);
});
test('invalid diagnostic options are rejected before restoration',()=>{
 const raw=defaults();raw.diagnostic['m1-l1']={index:4,correct:false};
 assert.throws(()=>validate(raw,context),/Invalid course backup/);
});
test('invalid reflection types are rejected',()=>{
 const raw=defaults();raw.practice['m1-l1']={text:'mistakenly saved as an object'};
 assert.throws(()=>validate(raw,context),/Invalid course backup/);
});
test('invalid checklist entries are rejected',()=>{
 const raw=defaults();raw.checks['m1-l1']=[0,10];
 assert.throws(()=>validate(raw,context),/Invalid course backup/);
});
test('invalid numeric lab settings are rejected',()=>{
 const raw=defaults();raw.labState.economics={daily:'not a number'};
 assert.throws(()=>validate(raw,context),/Invalid course backup/);
});
test('validation never mutates its input or another saved state',()=>{
 const previous=defaults();previous.practice['m1-l1']='Keep this note.';
 const snapshot=JSON.stringify(previous);
 const invalid=defaults();invalid.notebook.scope__problem=42;
 assert.throws(()=>validate(invalid,context));
 assert.equal(JSON.stringify(previous),snapshot);
 const valid=validate(previous,context);valid.practice['m1-l1']='Changed restored copy';
 assert.equal(JSON.stringify(previous),snapshot);
});
test('bilingual simulation evidence round-trips',()=>{
 const raw=defaults();
 raw.labState.integration={key:'event_id',transaction:true,versionGuard:true,retry:true,failure:true,ran:true,evidence:{kind:'simulation',lab:'integration',recordedAt:'2026-12-23T12:00:00.000Z',configuration:{key:'event_id'},result:{effects:6,precision:null},summary:{en:'A simulated result',fa:'نتیجه شبیه‌سازی'}}};
 assert.deepEqual(validate(raw,context).labState.integration,raw.labState.integration);
});
test('all course pages have bilingual exercises with exactly one correct choice',()=>{
 assert.equal(context.lessons.length,32);
 for(const l of context.lessons){
  assert.equal(l.exercise.options.filter(x=>x.correct).length,1,l.id);
  assert.ok(l.title.en&&l.title.fa,l.id);
  assert.ok(l.exercise.options.every(x=>x.feedback.en&&x.feedback.fa),l.id);
 }
});
