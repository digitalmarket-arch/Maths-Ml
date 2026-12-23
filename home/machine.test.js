// The known answers of the home page (plan/0-shared.md, section 12). The maths itself is tested in learn.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LIGHTS, N, START, TASKS, derive, moved, pressed, readings, settled } from './machine.js';
import { watchTasks } from '../assets/js/ui/tasks.js';
import { nearly } from '../tests/nearly.js';

// Presses «एक कदम सुधारिए» so many times.
function after(presses, state = START) {
  let now = state;
  for (let i = 0; i < presses; i++) now = pressed(now);
  return now;
}

const isDone = (task, state) => TASKS[task].done(state, derive(state), {});

test('the page opens with a flat line and the error 210.5', () => {
  assert.deepEqual(readings(START), { w: '0', b: '0', error: '210.5', slopeW: '−9', slopeB: '−28' });
});

test('one press gives w 0.9, b 2.8 and the error 133.055', () => {
  const { w, b, error } = readings(after(1));
  assert.deepEqual([w, b, error], ['0.9', '2.8', '133.055']);
});

test('the trail holds the error of the start and of every press', () => {
  nearly(after(3).trail, [210.5, 133.055, 84.523, 53.9685], 5e-4);
  assert.equal(derive(after(3)).steps, 3);
});

test('press 19 is the first with an error of at most 1.05, and there the third task is noticed', () => {
  assert.equal(isDone(2, after(18)), false);
  assert.equal(isDone(2, after(19)), true);
});

test('left to itself, the machine comes to rest at the best line', () => {
  let state = START;
  let presses = 0;
  while (!settled(state)) { state = pressed(state); presses += 1; }
  assert.ok(presses >= 19 && presses <= 45, `${presses} presses`); // under 20 seconds
  const { w, b, error } = readings(state);
  assert.deepEqual([w, b, error], ['3', '14', '1']);
});

test('by hand: w in steps of 0.5 from −2 to 6, b in steps of 1 from 0 to 24', () => {
  const by = (patch) => { const { w, b } = moved(START, patch); return [w, b]; };
  assert.deepEqual(by({ w: 1.2 }), [1, 0]);
  assert.deepEqual(by({ w: 1.3 }), [1.5, 0]);
  assert.deepEqual([by({ w: -9 }), by({ w: 9 })], [[-2, 0], [6, 0]]);
  assert.deepEqual([by({ b: 13.6 }), by({ b: -3 }), by({ b: 99 })], [[0, 14], [0, 0], [0, 24]]);
});

test('moving one number by hand keeps the other one, and a new trail begins', () => {
  const state = moved(after(5), { w: 3 });
  nearly([state.w, state.b], [3, after(5).b]);
  assert.equal(derive(state).steps, 0);
  assert.equal(state.trail.length, 1);
});

test('no task is finished when the page opens', () => {
  assert.deepEqual(TASKS.map((_, i) => isDone(i, START)), [false, false, false]);
});

test('task 1 is noticed when both numbers are well placed by hand', () => {
  assert.equal(isDone(0, moved(moved(START, { b: 14 }), { w: 2.5 })), true);
  assert.equal(isDone(0, moved(START, { b: 14 })), false, 'one handle alone is not enough');
  assert.equal(isDone(0, after(19)), false, 'the machine did it, not the hand');
});

test('task 2 is noticed at the third press', () => {
  assert.deepEqual([2, 3].map((n) => isDone(1, after(n))), [false, true]);
});

test('task 2 counts the presses of the reader, not the steps that the machine takes by itself', () => {
  let state = START;
  for (let i = 0; i < 25; i++) state = pressed(state, { byItself: true });
  assert.equal(isDone(1, state), false);
  assert.equal(isDone(2, state), true, 'running by itself is task 3');
});

test('task 2: on the best line the error does not fall, so the presses do not count', () => {
  const best = moved(moved(START, { b: 14 }), { w: 3 });
  assert.equal(isDone(1, after(3, best)), false);
});

test('task 3: a line that was already good before the machine started does not count', () => {
  const best = moved(moved(START, { b: 14 }), { w: 3 });
  assert.equal(isDone(2, after(5, best)), false);
});

test('all three tasks can be finished one after the other, in any order', () => {
  const watch = watchTasks(TASKS, { inOrder: false });
  const seen = [];
  const look = (state) => { for (let i = watch.check(state, derive(state)); i !== -1; i = watch.check(state, derive(state))) seen.push(i); };
  look(after(19));
  look(moved(moved(START, { w: 3 }), { b: 14 }));
  assert.deepEqual(seen, [1, 2, 0]);
});

test('seven doors, and each lights something of its own', () => {
  assert.equal(Object.keys(LIGHTS).length, 7);
  assert.equal(new Set(Object.values(LIGHTS).map(String)).size, 7);
});

test('every number in the text', () => {
  assert.deepEqual(N(), {
    days: '8', averageSpend: '4,000', thousand: '1,000', few: '3', rate: '0.1',
    bestError: '1', bestW: '3', bestB: '14', zero: '0', rupeeW: '3', rupeeB: '2',
    saved: '2', bytes: '8',
    lessons: '36', mainLessons: '28', sideLessons: '8', circles: '3',
    mainHours: '19', allHours: '24', weekHours: '4', weeksFrom: '4', weeksTo: '5',
    schoolFacts: '7', schoolMinutes: '10',
  });
});
