const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {defaults, validate} = require('../dist/state.js');
const valueLab = require('../dist/value-lab.js');
const fixture = {window: {}};
for (const name of ['course', 'extras', 'lab-data', 'labs', 'value-lab', 'workflow-labs', 'pilot-lab', 'deployment-lab', 'incident-lab', 'lab-review']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../dist/' + name + '.js'), 'utf8'), fixture);
}
const course = JSON.parse(JSON.stringify(fixture.window.FDE_COURSE));
const extras = JSON.parse(JSON.stringify(fixture.window.FDE_EXTRAS));
const lessons = course.modules.flatMap(m => m.lessons);
const newIds = ['m2-l4','m3-l4','m4-l4','m5-l4','m6-l4','m7-l4','m7-l5','m8-l4'];
const priorIds = Array.from({length: 8}, (_, m) => Array.from({length: 3}, (_, l) => `m${m + 1}-l${l + 1}`)).flat();

function verifyBilingual(node, location = 'root') {
  if (!node || typeof node !== 'object') return;
  if (Object.hasOwn(node, 'en') || Object.hasOwn(node, 'fa')) {
    assert.ok(Object.hasOwn(node, 'en') && Object.hasOwn(node, 'fa'), location);
    for (const language of ['en', 'fa']) {
      assert.ok(typeof node[language] === 'string' || Array.isArray(node[language]), location + '.' + language);
      assert.ok(node[language].length > 0, location + '.' + language);
    }
  }
  for (const [key, value] of Object.entries(node)) verifyBilingual(value, location + '.' + key);
}

test('expanded curriculum retains every prior lesson ID and keeps the capstone last', () => {
  assert.equal(lessons.length, 32);
  assert.equal(new Set(lessons.map(l => l.id)).size, 32);
  for (const id of [...priorIds, ...newIds]) assert.ok(lessons.some(l => l.id === id), id);
  assert.equal(lessons.at(-1).id, 'm8-l3');
  assert.equal(course.optionOrderVersion, 1);
});

test('all new lesson sections, response comparisons and notebook fields have both languages', () => {
  verifyBilingual(course);
  verifyBilingual(extras);
  for (const id of newIds) {
    const lesson = lessons.find(l => l.id === id);
    assert.ok(lesson.practice.workedAnswer?.en && lesson.practice.workedAnswer?.fa, id);
    assert.equal(lesson.exercise.options.filter(o => o.correct).length, 1, id);
  }
  assert.equal(lessons.filter(l => l.practice.workedAnswer).length, 20);
});

test('code and comparison tables have a renderable, bilingual shape', () => {
  const sections = lessons.flatMap(l => l.sections);
  assert.ok(sections.some(s => s.code));
  assert.ok(sections.some(s => s.table));
  for (const section of sections) {
    if (section.code) {
      assert.equal(typeof section.code.text, 'string');
      assert.equal(typeof section.code.language, 'string');
    }
    if (section.table) {
      const {headers, rows} = section.table;
      assert.equal(headers.en.length, headers.fa.length);
      assert.equal(rows.en.length, rows.fa.length);
      for (const lang of ['en', 'fa']) {
        assert.ok(rows[lang].every(row => row.length === headers[lang].length));
        assert.ok(rows[lang].flat().every(cell => typeof cell === 'string' && cell.trim()));
      }
    }
  }
});

test('old completed work remains complete after the curriculum grows', () => {
  const raw = defaults();
  for (const id of priorIds) {
    const lesson = lessons.find(l => l.id === id);
    raw.completed[id] = '2026-12-23T12:00:00.000Z';
    raw.practice[id] = 'Saved prior reflection: keep the evidence, assumptions, decision owner and next step.';
    raw.checks[id] = [0, 1, 2];
    raw.answers[id] = {index: lesson.exercise.options.findIndex(o => o.correct), correct: true, attempts: 2, missed: false};
  }
  raw.bookmarks = ['m3-l2', 'm8-l3'];
  raw.lastLesson = 'm8-l3';
  assert.deepEqual(validate(raw, {lessons, extras}), raw);
});

test('all seven labs are registered and prior saved results survive restore', () => {
  assert.deepEqual(Array.from(fixture.window.FDELabs.catalog, l => l.id), ['integration', 'retrieval', 'evaluation', 'economics', 'value', 'deployment', 'incident']);
  const raw = defaults();
  raw.labsDone.value = true;
  raw.labState.value = {...valueLab.defaults, ran: true, evidence: {
    kind: 'simulation', lab: 'value', recordedAt: '2026-12-23T12:00:00.000Z',
    configuration: {...valueLab.defaults}, result: valueLab.calculate(valueLab.defaults),
    summary: {en: 'An estimated value case', fa: 'توجیه پروژه برآوردی'}
  }};
  raw.notebook.value__population = 'Check matched mean handling time before promising saved hours.';
  const restored = validate(raw, {lessons, extras});
  assert.deepEqual(restored.labState.value, raw.labState.value);
  assert.equal(restored.labsDone.value, true);
  assert.equal(restored.notebook.value__population, raw.notebook.value__population);
});

test('out-of-range value percentages cannot be restored', () => {
  for (const key of ['eligiblePct', 'adoptionPct', 'reworkPct']) {
    const raw = defaults();
    raw.labState.value = {...valueLab.defaults, [key]: 101};
    assert.throws(() => validate(raw, {lessons, extras}), /Invalid course backup/);
  }
});

test('new templates use unique keys and accept saved learner work', () => {
  assert.equal(extras.templates.length, 8);
  assert.equal(new Set(extras.templates.map(t => t.id)).size, 8);
  const raw = defaults();
  for (const id of ['value', 'adoption', 'decision']) {
    const template = extras.templates.find(t => t.id === id);
    assert.ok(template && template.fields.length >= 5, id);
    assert.equal(new Set(template.fields.map(f => f.id)).size, template.fields.length);
    for (const field of template.fields) raw.notebook[id + '__' + field.id] = 'A saved learner response.';
  }
  assert.deepEqual(validate(raw, {lessons, extras}).notebook, raw.notebook);
  assert.ok(extras.discoveryChallenge?.claims.length >= 2);
  assert.ok(extras.discoveryChallenge?.workedAnswer.en && extras.discoveryChallenge?.workedAnswer.fa);
  assert.ok(extras.interviews.every(c => c.challenge?.prompt.en && c.challenge?.comparison.fa));
});
