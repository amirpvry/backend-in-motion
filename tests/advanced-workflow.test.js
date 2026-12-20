const {test} = require('node:test');
const assert = require('node:assert/strict');
const {advancedSteps} = require('../src/course/advanced-workflow');

test('crash after commit leaves a submission but no published job', () => {
  const end = advancedSteps.lost.at(-1);
  assert.equal(end[4], true);
  assert.deepEqual(end[3], ['Saved', 'Not published', 'Not graded', 'Not delivered']);
});

test('callback failure does not erase the existing grade', () => {
  const end = advancedSteps.callback.at(-1);
  assert.deepEqual(end[3], ['Saved', 'Processed', 'Saved', 'Failed']);
  assert.match(end[2], /not grading/);
});

test('outbox relay recovers from the same crash', () => {
  const steps = advancedSteps.outbox;
  assert.equal(steps[2][4], true);
  assert.equal(steps[2][5], 'Pending');
  assert.equal(steps[3][5], 'Sent');
  assert.match(steps[3][2], /duplicate delivery/);
  assert.deepEqual(steps.at(-1)[3], advancedSteps.happy.at(-1)[3]);
});
