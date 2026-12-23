const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const data=require('../dist/lab-data.js');
const pilot=require('../dist/pilot-lab.js');
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);

test('all supplied pilot rows have explicit eligibility and exclusion accounting',()=>{
  const r=pilot.analyze(data.pilot.rows);
  assert.deepEqual(r.counts,{raw:219,valid:208,selectedEligible:208,excluded:11,unmatched:8,common:200});
  const counts={};r.excluded.forEach(e=>counts[e.reason]=(counts[e.reason]||0)+1);
  assert.deepEqual(counts,{outside_eligible_faq_pilot:8,missing_effort_component:2,duplicate_ticket_id:1});
});

test('matching cohorts alone leaves a misleading improvement when the work mix changes',()=>{
  const r=pilot.analyze(data.pilot.rows,{comparison:'matched'});
  near(r.before.mean,15.2);near(r.after.mean,11.6);near(r.reductionPct,23.684210526315788);
  assert.equal(r.before.n,100);assert.equal(r.after.n,100);
  assert.ok(r.strata.every(s=>s.after.mean>s.before.mean));
});

test('fixed before-period weights reveal extra work while preserving denominator and clock',()=>{
  const r=pilot.analyze(data.pilot.rows,{comparison:'standardized'});
  near(r.before.mean,15.2);near(r.after.mean,16.8);near(r.change,1.6);
  near(r.reductionPct,-10.526315789473696);
  near(r.before.response,9.6);near(r.after.response,8.6);
  near(r.before.accuracy,.92);near(r.after.accuracy,.92);
  assert.equal(r.canClaimFullEffort,true);assert.equal(r.claimsCausal,false);
  assert.equal(r.after.median,null,'do not invent a population median by averaging group medians');
});

test('excluding review and rework changes the math and invalidates a whole-task claim',()=>{
  const complete=pilot.analyze(data.pilot.rows,{comparison:'standardized'});
  const incomplete=pilot.analyze(data.pilot.rows,{comparison:'standardized',includeReview:false,includeRework:false});
  assert.ok(incomplete.after.mean<complete.after.mean);
  assert.equal(incomplete.canClaimFullEffort,false);
  assert.deepEqual(incomplete.after.components,complete.after.components,'recorded costs remain visible');
});

test('business hours honor the explicit sample calendar and differ from elapsed hours',()=>{
  near(pilot.businessHours('2026-11-06T16:00:00Z','2026-11-09T10:00:00Z'),2);
  assert.throws(()=>pilot.businessHours('2026-11-09T10:00:00Z','2026-11-06T16:00:00Z'));
  const business=pilot.analyze(data.pilot.rows,{clock:'business'});
  const wall=pilot.analyze(data.pilot.rows,{clock:'wall'});
  assert.ok(wall.before.response>business.before.response);
  assert.equal(wall.before.mean,business.before.mean,'response clock cannot alter active effort');
});

test('missing observations stay missing and empty comparisons have undefined metrics',()=>{
  const sample=[{...data.pilot.rows[0],review_minutes:''},{...data.pilot.rows[0],ticket_id:'valid'}];
  const r=pilot.analyze(sample,{comparison:'standardized'});
  assert.equal(r.excluded.length,1);
  assert.equal(r.before.mean,null);assert.equal(r.after.mean,null);assert.equal(r.reductionPct,null);
  assert.equal(r.counts.unmatched,1);
});

test('browser pilot calculations match the independent runnable Python analysis',()=>{
  const python=JSON.parse(execFileSync('python3',['analysis.py','--json'],{cwd:path.join(__dirname,'../deployment-kit'),encoding:'utf8'}));
  const js=pilot.analyze(data.pilot.rows,{comparison:'standardized'});
  assert.equal(js.counts.raw,python.counts.raw_rows);
  assert.equal(js.counts.excluded,python.counts.excluded_rows);
  near(js.before.mean,python.standardized.before.mean_active_minutes);
  near(js.after.mean,python.standardized.after.mean_active_minutes);
  near(js.before.response,python.standardized.before.mean_response_business_hours);
  near(js.after.accuracy,python.standardized.after.correct_rate);
  assert.deepEqual(js.excluded,python.exclusions);
});

test('invalid comparison controls are rejected before calculations',()=>{
  assert.throws(()=>pilot.analyze(data.pilot.rows,{comparison:'causal'}));
  assert.throws(()=>pilot.analyze(data.pilot.rows,{includeReview:0}));
  assert.throws(()=>pilot.analyze(data.pilot.rows,{clock:'median'}));
});
