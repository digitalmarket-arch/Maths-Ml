import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  secantSlope, derivative, gradient, descentStep, descentPath, riemannSum,
} from './calculus.js';
import { square } from './functions.js';
import { nearly } from '../../../tests/nearly.js';

test('the slope of x² over a gap at x = 3', () => {
  nearly(secantSlope(square, 3, 1), 7);
  nearly(secantSlope(square, 3, 0.1), 6.1);
  nearly(secantSlope(square, 3, 0.01), 6.01);
});

test('derivative of x² and of (3x + 1)²', () => {
  nearly(derivative(square, 3), 6, 1e-6);
  nearly(derivative((x) => (3 * x + 1) ** 2, 1), 24, 1e-6);
});

test('gradient: one slope for each input', () => {
  nearly(gradient(([x, y]) => x * x + 3 * y * y, [1, 2]), [2, 12], 1e-6);
});

test('gradient leaves the point it was given unchanged', () => {
  const point = [1, 2];
  gradient(([x, y]) => x + y, point);
  assert.deepEqual(point, [1, 2]);
});

test('one step downhill', () => {
  nearly(descentStep([4], [8], 0.1), [3.2]);
  nearly(descentStep([1, 2], [2, 12], 0.5), [0, -4]);
});

test('ten steps down x² with rate 0.1', () => {
  const path = descentPath(([x]) => [2 * x], [4], 0.1, 10);
  assert.equal(path.length, 11, 'the start counts as a point');
  nearly(path.slice(0, 4), [[4], [3.2], [2.56], [2.048]]);
  nearly(path[10], [0.4294967296]);
});

test('rate 1.0 jumps between two places, rate 1.1 runs away', () => {
  nearly(descentPath(([x]) => [2 * x], [4], 1.0, 3), [[4], [-4], [4], [-4]]);
  nearly(descentPath(([x]) => [2 * x], [4], 1.1, 3), [[4], [-4.8], [5.76], [-6.912]]);
});

test('area under 2x from 0 to 3 by thin rectangles', () => {
  const speed = (x) => 2 * x;
  nearly(riemannSum(speed, 0, 3, 300), 9);
  nearly(riemannSum(speed, 0, 3, 3, 'left'), 6);
  nearly(riemannSum(speed, 0, 3, 3, 'right'), 12);
  nearly(riemannSum(speed, 0, 2, 4, 'left'), 3);
});
