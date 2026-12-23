'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const lab = require('../dist/deployment-lab.js');
const demo = {...lab.defaults,mode:'demo',identity:'training',runtime:'local',source:'synthetic',egress:'none',location:'local',operation:'manual'};
const pilot = {...lab.defaults,mode:'pilot',identity:'sso',runtime:'approved',source:'readonly',egress:'allowlist',location:'complete',operation:'owned'};

test('current brief permits the synthetic demo but not a customer pilot', () => {
  const r = lab.evaluate(demo);
  assert.equal(r.feasible,true);
  assert.equal(r.canCommit,true);
  assert.equal(r.scheduleDays,3);
  assert.equal(r.resourceCost,1800);
  const p = lab.evaluate(pilot);
  assert.equal(p.feasible,false);
  assert.equal(p.pendingEvidence.length,7);
  assert.equal(p.reviewDays,4);
  assert.equal(p.scheduleDays,7);
  assert.equal(p.withinDeadline,false);
});

test('a selected operating plan cannot replace missing handover evidence', () => {
  const r = lab.evaluate({...pilot,snapshot:'access'});
  assert.deepEqual(r.pendingEvidence,['R07']);
  assert.deepEqual(r.blockers.map(x=>x.id),['approval-handover']);
  assert.equal(r.scheduleDays,5);
  assert.equal(r.withinDeadline,true);
  assert.equal(r.canCommit,false);
});

test('the complete fictional evidence still only permits the narrow plan', () => {
  assert.equal(lab.evaluate({...pilot,snapshot:'ready'}).canCommit,true);
  const expanded=lab.evaluate({...pilot,snapshot:'ready',mode:'expanded',source:'billing'});
  assert.equal(expanded.canCommit,false);
  assert.equal(expanded.scheduleDays,null);
  assert.ok(expanded.blockers.some(x=>x.id==='narrow-scope'));
  assert.ok(expanded.blockers.some(x=>x.id==='plan-source'));
});

test('no scenario permits an unapproved provider endpoint or automatic sending', () => {
  for(const snapshot of lab.snapshots) {
    const r=lab.evaluate({...pilot,snapshot:snapshot.id,egress:'provider',operation:'automatic'});
    assert.ok(r.blockers.some(x=>x.id==='plan-egress'));
    assert.ok(r.blockers.some(x=>x.id==='plan-operation'));
    assert.equal(r.canCommit,false);
  }
});

test('approved customer data needs complete storage and a real runtime/identity plan', () => {
  const r=lab.evaluate({...pilot,snapshot:'ready',location:'primary',identity:'training',runtime:'pages'});
  assert.deepEqual(r.blockers.map(x=>x.id),['plan-identity','plan-runtime','plan-location']);
  assert.equal(r.feasible,false);
});

test('resource cost excludes review waiting and budget/deadline do not grant approval', () => {
  const r=lab.evaluate({...pilot,reviewDelay:3,buildDays:1,validationDays:2,dayRate:500,budget:1000});
  assert.equal(r.reviewDays,7);
  assert.equal(r.scheduleDays,10);
  assert.equal(r.resourceCost,1500);
  assert.equal(r.withinBudget,false);
  assert.equal(r.canCommit,false);
  const funded=lab.evaluate({...pilot,buildDays:0,validationDays:0,budget:100000});
  assert.equal(funded.withinBudget,true);
  assert.equal(funded.withinDeadline,true);
  assert.equal(funded.feasible,false);
});

test('feasible scope can still need deadline or budget renegotiation', () => {
  const r=lab.evaluate({...pilot,snapshot:'ready',buildDays:5,validationDays:1,dayRate:600,budget:2500});
  assert.equal(r.feasible,true);
  assert.equal(r.scheduleDays,6);
  assert.equal(r.withinDeadline,false);
  assert.equal(r.resourceCost,3600);
  assert.equal(r.withinBudget,false);
  assert.equal(r.canCommit,false);
});

test('unknown injected fields do not alter approvals or recursively retain evidence', () => {
  const r=lab.evaluate({...pilot,approved:lab.requirements.map(x=>x.id),ran:true,evidence:{configuration:{nested:true}}});
  assert.equal(r.feasible,false);
  assert.equal(Object.hasOwn(r.config,'approved'),false);
  assert.equal(Object.hasOwn(r.config,'ran'),false);
  assert.equal(Object.hasOwn(r.config,'evidence'),false);
});

test('invalid choices and numeric input are rejected rather than silently coerced', () => {
  for(const invalid of [{mode:'ship-anything'},{snapshot:'approved-by-me'},{reviewDelay:-1},{buildDays:1.5},{dayRate:Infinity},{budget:NaN},{validationDays:'1'}]) {
    assert.throws(()=>lab.evaluate({...demo,...invalid}));
  }
  assert.equal(lab.evaluate({...demo,dayRate:0,budget:0}).resourceCost,0);
});

test('approval and plan feedback includes bilingual explanations and traceable owners', () => {
  for(const configuration of [demo,pilot,{...pilot,snapshot:'ready'}]) {
    for(const result of lab.evaluate(configuration).checks) {
      assert.ok(result.id && result.owner && result.evidence);
      assert.ok(result.title.en && result.title.fa);
      assert.ok(result.detail.en && result.detail.fa);
    }
  }
  assert.equal(lab.requirements.length,7);
  assert.equal(lab.snapshots.length,3);
});
