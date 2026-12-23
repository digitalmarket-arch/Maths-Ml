import test from 'node:test';
import assert from 'node:assert/strict';
import { watchTasks } from './tasks.js';

const TASKS = [
  { done: (state) => state.x >= 3 },
  { done: (state, d, memo) => memo.predicted !== undefined && state.x === 5 },
  { done: (state, d) => d.double === 0 },
];
const look = (watch, x) => watch.check({ x }, { double: 2 * x });

test('tasks are noticed in their order, one at a time', () => {
  const watch = watchTasks(TASKS);
  assert.equal(look(watch, 0), -1, 'task 3 fits, but task 1 comes first');
  assert.equal(look(watch, 3), 0);
  assert.equal(look(watch, 5), -1, 'task 2 waits for a prediction');
  watch.memos[1].predicted = '4';
  assert.equal(look(watch, 5), 1);
  assert.equal(look(watch, 0), 2);
  assert.equal(look(watch, 3), -1, 'nothing is noticed twice');
  assert.deepEqual(watch.finished, [true, true, true]);
});

test('ticks from an earlier visit are kept', () => {
  const watch = watchTasks(TASKS, { finished: [true, true, false] });
  assert.equal(look(watch, 4), -1);
  assert.equal(look(watch, 0), 2);
});

test('on the home page the tasks have no order', () => {
  const watch = watchTasks(TASKS, { inOrder: false });
  assert.equal(look(watch, 0), 2);
  assert.equal(look(watch, 3), 0);
});
