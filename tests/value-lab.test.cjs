const test = require('node:test');
const assert = require('node:assert/strict');
const {defaults, calculate} = require('../dist/value-lab.js');
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test('the starting business case keeps time, resource value and cash distinct', () => {
  const r = calculate(defaults);
  close(r.eligible, 240);
  close(r.assisted, 144);
  close(r.netMinutesPerAssisted, 7.4);
  close(r.grossHours, 17.76);
  close(r.netHours, 15.76);
  close(r.capacityValue, 551.6);
  close(r.netCapacityValue, 481.6);
  close(r.upfrontResource, 3300);
  close(r.capacityPayback, 3300 / 481.6);
  assert.equal(r.cashAvoided, 0);
  assert.equal(r.cashNet, -70);
  assert.equal(r.cashPayback, null);
});

test('lower use and more rework reduce value even when gross traffic is unchanged', () => {
  const r = calculate({...defaults, adoptionPct: 30, reworkPct: 20});
  close(r.assisted, 72);
  close(r.netMinutesPerAssisted, 6.8);
  close(r.netHours, 6.16);
  close(r.netCapacityValue, 145.6);
  close(r.capacityPayback, 3300 / 145.6);
});

test('zero eligibility or adoption still incurs entered operating costs', () => {
  for (const override of [{eligiblePct: 0}, {adoptionPct: 0}, {volume: 0}]) {
    const r = calculate({...defaults, ...override});
    assert.equal(r.assisted, 0);
    assert.equal(r.netHours, -2);
    assert.equal(r.netCapacityValue, -140);
    assert.equal(r.capacityPayback, null);
    assert.equal(r.cashPayback, null);
  }
});

test('a slower workflow reports extra work instead of hiding negative savings', () => {
  const r = calculate({...defaults, assistedMeanMinutes: 30});
  close(r.netMinutesPerAssisted, -12.6);
  close(r.netHours, -32.24);
  assert.ok(r.netCapacityValue < 0);
  assert.equal(r.capacityPayback, null);
  assert.equal(r.breakEvenAdoptionPct, null);
  assert.equal(r.cashAvoided, 0);
});

test('cash payback appears only with a positive documented avoided-spend assumption', () => {
  const r = calculate({...defaults, avoidableCashPerHour: 10});
  close(r.cashAvoided, 157.6);
  close(r.cashNet, 87.6);
  close(r.cashPayback, 500 / 87.6);
  close(r.netCapacityValue, 481.6);
});

test('weekly resource break-even is dimensionally consistent', () => {
  const initial = calculate(defaults);
  const atBreakEven = calculate({...defaults, adoptionPct: initial.breakEvenAdoptionPct});
  close(atBreakEven.netCapacityValue, 0);
  assert.ok(calculate({...defaults, weeklyCashCost: 5000}).breakEvenAdoptionPct > 100);
});

test('zero or negative benefit never produces infinite payback', () => {
  for (const override of [{hourlyValue: 0}, {baselineMeanMinutes: 0}, {volume: 0}]) {
    const r = calculate({...defaults, ...override});
    assert.equal(r.capacityPayback, null);
    assert.ok(Object.values(r).every(v => v === null || typeof v === 'boolean' || Number.isFinite(v)));
  }
  const noUpfront = calculate({...defaults, buildHours: 0, setupCash: 0, avoidableCashPerHour: 10});
  assert.equal(noUpfront.capacityPayback, 0);
  assert.equal(noUpfront.cashPayback, 0);
});

test('flat zero weekly balance is different from negative benefit and upfront payback', () => {
  const flat = calculate({...defaults, baselineMeanMinutes: 10, assistedMeanMinutes: 10, reworkPct: 0, maintenanceHours: 0, weeklyCashCost: 0});
  assert.equal(flat.weeklyBalanceFlatZero, true);
  assert.equal(flat.breakEvenAdoptionPct, 0);
  assert.equal(flat.capacityPayback, null);
  const loss = calculate({...defaults, assistedMeanMinutes: 30, maintenanceHours: 0, weeklyCashCost: 0});
  assert.equal(loss.weeklyBalanceFlatZero, false);
  assert.equal(loss.breakEvenAdoptionPct, null);
  assert.ok(loss.netCapacityValue < 0);
});

test('invalid assumptions are rejected rather than silently coerced', () => {
  for (const override of [
    {volume: ''}, {volume: '600'}, {volume: null}, {volume: NaN}, {volume: Infinity},
    {weeklyCashCost: -1}, {adoptionPct: 101}, {eligiblePct: -1}, {reworkPct: 100.1},
    {assistedMeanMinutes: 10081}, {volume: 10000001}
  ]) assert.throws(() => calculate({...defaults, ...override}), /Invalid value assumption/);
  assert.throws(() => calculate({}), /Invalid value assumption/);
});
