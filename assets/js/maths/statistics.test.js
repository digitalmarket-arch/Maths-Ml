import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  sum, mean, median, variance, standardDeviation, standardize, correlation, bestLine,
  meanSquaredError, normalDensity, erf, normalBelow, normalWithin,
} from './statistics.js';
import { nearly } from '../../../tests/nearly.js';

const MARKS = [2, 4, 4, 4, 5, 5, 7, 9];

test('sum, mean and median', () => {
  assert.equal(sum(MARKS), 40);
  assert.equal(mean(MARKS), 5);
  assert.equal(median(MARKS), 4.5);
  assert.equal(median([9, 1, 5]), 5);
});

test('median does not reorder the list it was given', () => {
  const list = [9, 1, 5];
  median(list);
  assert.deepEqual(list, [9, 1, 5]);
});

test('spread: the site divides by n, and shows n − 1 once', () => {
  assert.equal(variance(MARKS), 4);
  assert.equal(standardDeviation(MARKS), 2);
  nearly(standardDeviation(MARKS, 'n-1'), 2.138089935, 1e-9);
});

test('standardized values have mean 0 and spread 1', () => {
  const z = standardize(MARKS);
  nearly(mean(z), 0);
  nearly(standardDeviation(z), 1);
  nearly(z[7], 2);
});

test('best line and correlation', () => {
  const xs = [1, 2, 3, 4, 5], ys = [2, 4, 5, 4, 5];
  const { w, b } = bestLine(xs, ys);
  nearly([w, b], [0.6, 2.2]);
  nearly(correlation(xs, ys), 0.7745966692, 1e-9);
  nearly(meanSquaredError(xs, ys, w, b), 0.48);
});

test('the bell curve', () => {
  nearly(normalDensity(0), 0.3989422804, 1e-9);
  nearly(normalDensity(12, 10, 2), 0.1209853623, 1e-9);
  nearly(normalBelow(0), 0.5);
  nearly(normalBelow(12, 10, 2), 0.8413447461, 1e-9);
});

test('erf agrees with the printed tables', () => {
  nearly(erf(0), 0);
  nearly(erf(0.5), 0.5204998778130465, 1e-12);
  nearly(erf(1), 0.8427007929497149, 1e-12);
  nearly(erf(3), 0.9999779095030014, 1e-12);
  nearly(erf(5.5), 0.9999999999999927, 1e-12);
  nearly(erf(-1), -0.8427007929497149, 1e-12);
});

test('68, 95 and 99.7', () => {
  nearly([normalWithin(1), normalWithin(2), normalWithin(3)],
    [0.682689492137, 0.954499736104, 0.997300203937], 1e-9);
});
