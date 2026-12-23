const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {defaults,validate}=require('../dist/state.js');
const fixture={window:{}};
for(const name of ['course','extras'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/'+name+'.js'),'utf8'),fixture);
const context={lessons:fixture.window.FDE_COURSE.modules.flatMap(m=>m.lessons),extras:fixture.window.FDE_EXTRAS};
const stamp='2026-12-23T12:00:00.000Z';
const evidence=id=>({kind:'simulation',lab:id,recordedAt:stamp,configuration:{scenario:'synthetic'},result:{checked:4},summary:{en:'Observed synthetic checks',fa:'بررسی‌های ساختگی مشاهده‌شده'}});
const review=()=>({prediction:'Expect stale sources.',reasoning:'Trace tr-002 differs from the approved version.',transfer:'Keep the affected slice paused until a fresh check passes.',ratings:{trace:{level:'adequate',evidence:'tr-002 and source snapshot'}},reviewMode:'self',reviewer:'',revealed:false,reviewedAt:stamp,evidenceRecordedAt:stamp});

test('expanded lab workspaces and reasoning reviews survive a backup without changing original settings',()=>{
  const raw=defaults();
  raw.labState.integration={key:'event_id',transaction:true,versionGuard:true,retry:true,ran:true,workflow:{view:'workflow',edits:{'returns-v2':'Learner source edit'},revoked:[],output:{status:'needs_review',citations:[{passage_id:'x',text:'Sample'}]}},review:review(),evidence:evidence('integration')};
  raw.labState.incident={workspace:{actions:['pause','rollback','replay'],evidenceIds:['trace:tr-002'],notes:'شاهد نسخه قدیمی'},review:review(),evidence:evidence('incident')};
  raw.labState.deployment={snapshot:'ready',mode:'pilot',identity:'sso',evidence:evidence('deployment')};
  raw.labState.value={volume:600,pilot:{comparison:'standardized',includeReview:true,includeRework:true,clock:'business',category:'all'},evidence:evidence('value')};
  raw.labsDone.incident=true;raw.labsDone.deployment=true;
  assert.deepEqual(validate(raw,context),raw);
});

test('a review of an earlier run is reopened on restore instead of attached to new evidence',()=>{
  const raw=defaults();raw.labState.incident={review:review(),evidence:{...evidence('incident'),recordedAt:'2026-12-23T13:00:00.000Z'}};
  const restored=validate(raw,context);
  assert.equal(restored.labState.incident.review.reviewedAt,null);
  assert.equal(restored.labState.incident.review.reasoning,raw.labState.incident.review.reasoning);
  assert.equal(raw.labState.incident.review.reviewedAt,stamp,'validation must not mutate supplied backup');
});

test('malformed lab review types, levels and timestamps fail before replacing saved work',()=>{
  for(const changed of [{reasoning:6},{reviewMode:'automatic'},{reviewedAt:'tomorrow'},{ratings:{x:{level:'certified',evidence:'claim'}}}]){
    const raw=defaults();raw.labState.value={review:{...review(),...changed},evidence:evidence('value')};
    assert.throws(()=>validate(raw,context),/Invalid course backup/);
  }
});
