'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const incident = require('../dist/incident-lab.js');
const data = require('../dist/lab-data.js').incident;
const supportedEvidence = [
  'trace:tr-002',
  'source:2026-11-20T10:02:00Z:returns',
  'log:2026-11-20T10:03:30Z:connector.bootstrap'
];
const recover = ['pause', 'rollback', 'replay', 'check-en', 'check-fa', 'check-delivery', 'check-access', 'resume'];

test('evidence explorer retains all source records and filters the investigation window', () => {
  const records = incident.recordsFrom(data);
  assert.equal(records.length, 41);
  assert.equal(new Set(records.map(r => r.id)).size, records.length);
  assert.equal(incident.filterRecords(data, 'trace', 'recovery').length, 6);
  assert.equal(incident.filterRecords(data, 'trace', 'incident').length, 4);
  assert.ok(incident.filterRecords(data, 'log', 'incident').some(r => r.raw.skipped_historical_events === 2));
  assert.ok(!incident.filterRecords(data, 'all', 'incident').some(r => r.raw.trace_id === 'tr-006'));
  for (const id of supportedEvidence) assert.ok(records.some(r => r.id === id));
});

test('a causal explanation requires a trace, a changed source and skipped-update evidence', () => {
  const partial = incident.compareEvidence(data, ['trace:tr-002'], 'checkpoint');
  assert.equal(partial.facts.mismatch, true);
  assert.equal(partial.mechanismSupported, false);
  const complete = incident.compareEvidence(data, supportedEvidence, 'checkpoint');
  assert.equal(complete.mechanismSupported, true);
  assert.equal(complete.facts.configuration, false);
  assert.equal(complete.facts.restartDidNotRepair, false);
  assert.equal(complete.citedIds.length, 3);
  const extra = incident.compareEvidence(data, [...supportedEvidence, 'trace:tr-005', 'does-not-exist'], 'checkpoint');
  assert.equal(extra.facts.restartDidNotRepair, true);
  assert.equal(extra.citedIds.length, 4);
});

test('restarting a successful API does not repair its stale durable index', () => {
  const state = incident.simulate(['restart', 'check-en']);
  assert.equal(state.indexVersion, 1);
  assert.equal(state.publishedCursor, 'c100');
  assert.equal(state.restarts, 1);
  assert.equal(state.checks.en, false);
  assert.equal(state.checkRecords[0].result, '7 days / version 1');
  assert.equal(state.history[0].outcome, 'restart-still-stale');
});

test('configuration restoration alone is insufficient and replay respects containment', () => {
  assert.equal(incident.simulate(['rollback', 'check-fa']).checks.fa, false);
  assert.equal(incident.simulate(['replay']).history[0].outcome, 'replay-blocked-bootstrap');
  assert.equal(incident.simulate(['rollback', 'replay']).history[1].outcome, 'replay-needs-containment');
  assert.equal(incident.simulate(['rollback', 'replay']).indexVersion, 1);
});

test('recovery requires fresh topic, language, unaffected flow and access checks', () => {
  const premature = incident.simulate(['pause', 'rollback', 'replay', 'check-en', 'resume']);
  assert.equal(premature.indexVersion, 2);
  assert.equal(premature.resumed, false);
  assert.equal(premature.history.at(-1).outcome, 'resume-blocked');
  const state = incident.simulate(recover);
  assert.equal(state.resumed, true);
  assert.equal(state.paused, false);
  assert.equal(state.indexVersion, 2);
  assert.equal(state.publishedCursor, state.scanCursor);
  assert.equal(state.generation, 'g42');
  assert.equal(Object.values(state.checks).filter(Boolean).length, 4);
  assert.equal(new Set(state.checkRecords.map(r => r.requestId)).size, 4);
});

test('pre-rebuild checks cannot be reused and a later restart needs new checks', () => {
  const staleChecks = incident.simulate(['check-delivery', 'check-access', 'pause', 'rollback', 'replay', 'check-en', 'check-fa', 'resume']);
  assert.equal(staleChecks.resumed, false);
  assert.equal(staleChecks.checks.delivery, false);
  const restarted = incident.simulate([...recover.slice(0, -1), 'restart', 'resume']);
  assert.equal(restarted.indexVersion, 2);
  assert.equal(restarted.resumed, false);
  assert.equal(Object.values(restarted.checks).filter(Boolean).length, 0);
});

test('replay is idempotent and does not fabricate extra successful upserts', () => {
  const state = incident.simulate(['pause', 'rollback', 'replay', 'replay', 'replay']);
  assert.equal(state.upserts, 2);
  assert.equal(state.duplicateEventsIgnored, 4);
  assert.equal(state.history.at(-1).outcome, 'duplicate-replay-no-new-upserts');
});

test('workspace restore rejects unknown controls and bounds saved work', () => {
  const restored = incident.sanitizeWorkspace({recordType:'invented',phase:'bad',hypothesis:'invalid',notes:'x'.repeat(15000),actions:['restart','invalid',...Array(80).fill('pause')],evidenceIds:[supportedEvidence[0],supportedEvidence[0],'invalid'],selectedRecord:'invalid',compared:'yes'}, data);
  assert.equal(restored.recordType, 'all');
  assert.equal(restored.phase, 'incident');
  assert.equal(restored.hypothesis, 'checkpoint');
  assert.equal(restored.notes.length, 12000);
  assert.equal(restored.actions.length, 60);
  assert.deepEqual(restored.evidenceIds, ['trace:tr-002']);
  assert.equal(restored.selectedRecord, '');
  assert.equal(restored.compared, false);
});

test('inspection, comparison and simulation do not modify the source evidence', () => {
  const before = JSON.stringify(data);
  incident.recordsFrom(data);
  incident.compareEvidence(data, supportedEvidence, 'checkpoint');
  incident.simulate(recover);
  assert.equal(JSON.stringify(data), before);
});

test('browser module registers both-language interactive views and escapes a learner note', () => {
  const oldMount = () => 'original';
  const window = {FDELabs:{catalog:[],mount:oldMount},FDE_LAB_DATA:{incident:data}};
  const sandbox = {window};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../dist/incident-lab.js'),'utf8'), sandbox);
  assert.equal(window.FDELabs.catalog[0].id, 'incident');
  assert.equal(window.FDELabs.mount({}, 'retrieval', {}), 'original');
  for (const lang of ['en','fa']) {
    const events = {};
    const container = {innerHTML:'',addEventListener:(type,fn)=>{events[type]=fn;}};
    window.FDELabs.mount(container,'incident',{lang,values:{workspace:{notes:'<script>do not run</script>'}}});
    assert.ok(container.innerHTML.includes('&lt;script&gt;do not run&lt;/script&gt;'));
    assert.ok(!container.innerHTML.includes('<script>do not run</script>'));
    assert.ok(container.innerHTML.includes('data-action="replay"'));
    assert.ok(container.innerHTML.includes('data-action="check-fa"'));
    assert.ok(container.innerHTML.includes(lang === 'fa' ? 'dir="rtl"' : 'dir="ltr"'));
    assert.ok(events.click && events.input && events.change);
  }
});
