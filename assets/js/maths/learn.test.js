// The machine on the home page. Every number here stands in plan/0-shared.md, section 12.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lineError, lineSlopes, lineStep, HOME, HOME_RAW } from './learn.js';
import { bestLine, mean } from './statistics.js';
import { bytesForWeights } from './bits.js';
import { nearly } from '../../../tests/nearly.js';

// Presses «एक कदम सुधारिए» so many times and returns the state after each press.
function press(points, times, rate = 0.1) {
  const states = [{ w: 0, b: 0 }];
  for (let i = 0; i < times; i++) {
    const { w, b } = states[states.length - 1];
    states.push(lineStep(points, w, b, rate));
  }
  return states.map(({ w, b }) => ({ w, b, error: lineError(points, w, b) }));
}

const xs = HOME.map(([x]) => x), ys = HOME.map(([, y]) => y);

test('the eight days', () => {
  assert.deepEqual(xs, [-2, -1, -1, 0, 0, 1, 1, 2]);
  assert.deepEqual(ys, [7, 10, 13, 14, 15, 16, 17, 20]);
  assert.deepEqual(HOME_RAW.map(([x]) => x), [2, 3, 3, 4, 4, 5, 5, 6]);
  assert.equal(mean(HOME_RAW.map(([x]) => x)), 4, 'the average spend is 4 thousand rupees');
  assert.deepEqual(HOME_RAW.map(([x, y]) => [x - 4, y]), HOME);
});

test('the start: error 210.5, slopes −9 and −28', () => {
  assert.equal(lineError(HOME, 0, 0), 210.5);
  assert.deepEqual(lineSlopes(HOME, 0, 0), { w: -9, b: -28 });
});

test('one press', () => {
  const [, first] = press(HOME, 1);
  nearly([first.w, first.b, first.error], [0.9, 2.8, 133.055]);
});

test('the error after 2, 3, 5, 10 and 20 presses', () => {
  const states = press(HOME, 20);
  nearly([2, 3, 5, 10, 20].map((n) => states[n].error),
    [84.523, 53.9685, 22.4267, 3.2705, 1.0261], 5e-4);
  nearly([states[10].w, states[10].b], [2.9153, 12.4968], 5e-5);
});

test('the first press at which the error is small enough', () => {
  const states = press(HOME, 25);
  const firstBelow = (limit) => states.findIndex((s) => s.error <= limit);
  assert.deepEqual([1.5, 1.1, 1.05].map(firstBelow), [14, 17, 19]);
});

test('the best line has w 3 and b 14, and even there the error is 1', () => {
  const { w, b } = bestLine(xs, ys);
  nearly([w, b], [3, 14]);
  assert.equal(lineError(HOME, 3, 14), 1);
});

test('lines a reader can set by hand', () => {
  assert.deepEqual([[2, 14], [4, 14], [3, 12], [0, 14]].map(([w, b]) => lineError(HOME, w, b)),
    [2.5, 2.5, 5, 14.5]);
});

test('the same data in rupees: the same step runs away', () => {
  const rawBest = bestLine(HOME_RAW.map(([x]) => x), HOME_RAW.map(([, y]) => y));
  nearly([rawBest.w, rawBest.b], [3, 2]);
  assert.deepEqual(lineSlopes(HOME_RAW, 0, 0), { w: -121, b: -28 });
  const fast = press(HOME_RAW, 2);
  nearly([fast[1].error, fast[2].error], [1509.055, 10861.678], 5e-4);
});

test('the same data in rupees with a tiny rate: it crawls', () => {
  const slow = press(HOME_RAW, 50, 0.02);
  nearly([1, 2, 3].map((n) => slow[n].error), [15.642, 2.137, 1.2], 5e-4);
  nearly(slow[50].error, 1.096, 5e-4);
  assert.equal(slow.findIndex((s) => s.error <= 1.1), 44);
});

test('w and b are kept in 8 bytes', () => {
  assert.equal(bytesForWeights(2, 32), 8);
});
