// The known answers of lesson 2.1 (plan/2-calculus.md, 2.1, item 9).
import test from 'node:test';
import assert from 'node:assert/strict';
import { derivative, secantSlope } from '../../assets/js/maths/calculus.js';
import { parseNumber, roundTo } from '../../assets/js/maths/numbers.js';
import { judge } from '../../assets/js/ui/practice.js';
import { watchTasks } from '../../assets/js/ui/tasks.js';
import { stepNumbers } from '../../tests/pages.js';
import {
  GIVEN, N, PRACTICE, START, STEPS, TASKS, WITNESS, ball, derive, formulaValues, readings, trip, visit,
} from './lesson.js';

const six = (x) => roundTo(x, 6); // results carry a tiny tail, such as 6.100000000000012

test('the trip: metres after t seconds', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 5.5, 6, 7, 8].map(trip), [0, 1, 4, 9, 16, 22, 23.5, 24, 24, 24]);
});

test('the slope of the trip at each second', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map((t) => six(secantSlope(trip, t, 0.01))), [0.01, 2.01, 4.01, 6.01, 7.98, 3.98, 0, 0]);
  assert.deepEqual([1, 2, 3, 4.5, 5, 6.5].map((t) => six(derivative(trip, t))), [2, 4, 6, 6, 4, 0]);
});

test('while braking, a smaller gap brings the slope near 4', () => {
  assert.deepEqual(GIVEN.gaps.map((h) => six(secantSlope(trip, 5, h))), [2, 3, 3.8, 3.98, 3.998]);
});

test('while the auto stands, every gap gives exactly 0; just before, it does not', () => {
  for (const t of [6, 7]) for (const h of GIVEN.gaps) assert.equal(secantSlope(trip, t, h), 0);
  assert.equal(six(secantSlope(trip, 5.9, 0.1)), 0.2);
});

test('from behind the slope settles near 6 as well', () => {
  assert.deepEqual([-1, -0.1, -0.01].map((h) => six(secantSlope(trip, 3, h))), [5, 5.9, 5.99]);
});

test('what the picture shows at t = 3, h = 0.01', () => {
  const d = derive({ t: 3, h: 0.01, marks: [3] });
  assert.deepEqual(d.p, [3, 9]);
  assert.deepEqual(d.q.map(six), [3.01, 9.0601]);
  assert.equal(d.run, 0.01);
  assert.equal(six(d.rise), 0.0601);
  assert.equal(six(d.slope), 6.01);
  assert.deepEqual(d.dots.map((dot) => dot.map(six)), [[3, 6.01]]);
});

test('the live numbers and the numbers in the formula', () => {
  assert.deepEqual(readings(START), { t: '1', h: '1', rise: '3', slope: '3' });
  assert.deepEqual(readings({ t: 3, h: 0.001, marks: [] }), { t: '3', h: '0.001', rise: '0.006001', slope: '6.001' });
  assert.deepEqual(formulaValues({ t: 3, h: 0.01, marks: [] }), { sq: '9.0601', sp: '9', h: '0.01', slope: '6.01' });
});

test('every number in the text', () => {
  const n = N();
  const wanted = {
    rem: '3', a1: '7', a05: '6.5', a01: '6.1', a001: '6.01', d3: '6', avg: '3', kmh: '21.6',
    s3: '9', s31: '9.61', s301: '9.0601', d01: '0.61', d001: '0.0601', b5: '3.98', s6: '24', avg7: '3.43',
    q1: '4.1', q1s: '4.41', q1p: '4', q1d: '0.41', q1lim: '4',
    d5: '4', d4: '8', // the three predictions of task 2: the slopes at t = 5, 3 and 4
    d7: '0', zero: '0', on: '2', up: '6', ball: '5', ballExact: '4.9',
    sq: '9.0601', sp: '9', h: '0.01', slope: '6.01',
  };
  for (const [key, text] of Object.entries(wanted)) assert.equal(n[key], text, key);
});

/* ---------- the three tasks ---------- */

// The state after the reader's moves, as the page itself makes it.
const after = (...moves) => moves.reduce(visit, START);

test('no task is done when the page opens', () => {
  TASKS.forEach((task, i) => assert.ok(!task.done(START, derive(START), {}), `task ${i + 1}`));
});

test('each witness completes its task, and not before its last state', () => {
  const watch = watchTasks(TASKS);
  let state = START;
  WITNESS.forEach((moves, i) => {
    moves.forEach((move, j) => {
      if (move.remember) Object.assign(watch.memos[i], move.remember);
      else state = visit(state, move);
      assert.equal(watch.check(state, derive(state)), j === moves.length - 1 ? i : -1, `task ${i + 1}, move ${j + 1}`);
    });
  });
});

test('the tasks are not done by something that is only near', () => {
  const done = (i, state, memo = {}) => TASKS[i].done(state, derive(state), memo);
  assert.ok(!done(0, after({ t: 3, h: 0.1 })));
  assert.ok(!done(0, after({ t: 2, h: 0.01 })));
  assert.ok(!done(1, after({ t: 5, h: 0.01 })), 'a prediction comes first');
  assert.ok(done(1, after({ t: 5, h: 0.01 }), { predicted: '8' }));
  assert.ok(!done(2, after({ t: 5.9, h: 0.1 })));
});

test('a mark is left only while h is 0.01 or smaller', () => {
  assert.deepEqual(after({ h: 0.1 }, { t: 2 }).marks, []);
  assert.deepEqual(after({ t: 2 }, { h: 0.01 }).marks, [2]);
  assert.deepEqual(after({ t: 2 }, { h: 0.01 }, { t: 2.3 }).marks, [2, 2.1, 2.2, 2.3], 'a quick finger leaves no holes');
  assert.deepEqual(after({ t: 2 }, { h: 0.01 }, { t: 2.1 }, { t: 2 }).marks, [2, 2.1], 'no mark stands twice');
});

test('the steps of the player start from states that the page can reach', () => {
  assert.equal(STEPS.length, 5);
  for (const { state } of STEPS) {
    assert.ok(GIVEN.gaps.includes(state.h));
    assert.ok(state.t >= 0 && state.t <= 7);
  }
  assert.equal(derive(STEPS[3].state).dots.length, 71, 'step 4 shows the slope of every tenth of a second from 0 to 7');
});

test('each step shows the slope that its text names', () => {
  const named = stepNumbers('lessons/2-1-derivative/index.html');
  for (const i of [0, 1, 3]) {
    const { slope } = readings({ ...START, ...STEPS[i].state });
    assert.ok(named[i].includes(slope), `step ${i + 1} shows ${slope}, its text says ${named[i]}`);
  }
});

/* ---------- the practice question ---------- */

test('three questions with their answers', () => {
  const rows = [1, 2, 3, 4].map((seed) => PRACTICE.make(seed));
  assert.deepEqual(rows.map((r) => r.given.T), [3, 1, 4, 3]);
  assert.deepEqual(rows.map((r) => [six(r.parts.a.answer), six(r.parts.b.answer)]), [[30.5, 30], [10.5, 10], [40.5, 40], [30.5, 30]]);
  const { given } = rows[0];
  assert.deepEqual([given.ps, given.ps1, given.pd, given.pa, given.pa2, given.pdv, given.pavg, given.pno5].map(six), [45, 48.05, 3.05, 30.5, 30.05, 30, 15, 6.1]);
  assert.equal(ball(3), 45);
});

test('the right answer is accepted in every way of writing it', () => {
  const { a } = PRACTICE.make(1).parts;
  for (const typed of ['30.5', '३०.५', '30.50']) assert.equal(judge(a, parseNumber(typed)), 'right', typed);
});

test('each known mistake gets its own reply', () => {
  const { a, b } = PRACTICE.make(1).parts;
  assert.deepEqual([3.05, 48.05, 30, 6.1, 12].map((typed) => judge(a, typed)), ['gap', 'distance', 'limit', 'no-five', 'other']);
  assert.deepEqual(b.options.map(six), [15, 30, 30.5, 45]);
  assert.deepEqual(b.options.map((value) => judge(b, value)), ['average', 'right', 'gap-slope', 'distance']);
});

test('no question shows the same option twice', () => {
  for (const seed of [1, 2, 3]) {
    const shown = PRACTICE.make(seed).parts.b.options.map(six);
    assert.equal(new Set(shown).size, shown.length, `question ${seed}: ${shown}`);
  }
});
