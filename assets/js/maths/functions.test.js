import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  square, relu, sigmoid, line, slopeBetween, lineThrough, compound, log2, doublingsToReach, sumOver,
} from './functions.js';
import { nearly } from '../../../tests/nearly.js';

test('square, relu and sigmoid', () => {
  assert.equal(square(-3), 9);
  assert.equal(relu(2.5), 2.5);
  assert.equal(relu(-2.5), 0);
  assert.equal(relu(0), 0);
  assert.equal(sigmoid(0), 0.5);
  nearly(sigmoid(2.197224577), 0.9, 1e-6);
});

test('a line from w and b, the slope between two points, the line through them', () => {
  assert.equal(line(3, 14)(2), 20);
  assert.equal(slopeBetween([1, 2], [3, 8]), 3);
  assert.deepEqual(lineThrough([1, 2], [3, 8]), { w: 3, b: -1 });
});

test('compound interest: 100% in one year, added 1, 2 and 12 times', () => {
  assert.equal(compound(100, 1, 1), 200);
  assert.equal(compound(100, 1, 2), 225);
  nearly(compound(100, 1, 12), 261.303529, 1e-6);
  assert.equal(compound(100, 1, 1, 3), 800);
});

test('logarithm to base 2 and doublings', () => {
  assert.equal(log2(8), 3);
  assert.equal(log2(0.5), -1);
  assert.equal(doublingsToReach(160, 5), 5);
  nearly(doublingsToReach(10000000, 100000), 6.64385619, 1e-6);
});

test('sumOver adds a term for each whole number, both ends included', () => {
  assert.equal(sumOver(1, 4, (i) => i), 10);
  assert.equal(sumOver(2, 2, (i) => i * i), 4);
  assert.equal(sumOver(3, 2, (i) => i), 0);
});
