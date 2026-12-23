import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bayes, bayesCounts, normalize, expectedValue, binomial, binomialProbability,
} from './probability.js';
import { nearly } from '../../../tests/nearly.js';
import { roundTo } from './numbers.js';

test('Bayes: a rare illness and a good test', () => {
  const answer = bayes(0.01, 0.9, 0.09);
  nearly(answer, 0.0917431192660, 1e-9);
  assert.equal(roundTo(answer * 100, 1), 9.2);
});

test('the same answer by counting 10,000 people', () => {
  assert.deepEqual(bayesCounts(10000, 0.01, 0.9, 0.09), {
    ill: 100, healthy: 9900, illPositive: 90, illNegative: 10,
    healthyPositive: 891, healthyNegative: 9009, positives: 981, answer: 90 / 981,
  });
});

test('normalize makes the parts add up to 1', () => {
  nearly(normalize([1, 1, 2]), [0.25, 0.25, 0.5]);
});

test('expected value of one die', () => {
  nearly(expectedValue([1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6)), 3.5);
});

test('ways to choose, and the chance of k heads in n tosses', () => {
  assert.equal(binomial(10, 5), 252);
  assert.equal(binomial(4, 0), 1);
  assert.equal(binomial(4, 5), 0);
  nearly(binomialProbability(10, 5, 0.5), 252 / 1024);
  nearly(binomialProbability(3, 3, 0.1), 0.001);
});

test('all chances of 1,000 tosses add up to 1', () => {
  let total = 0;
  for (let k = 0; k <= 1000; k++) total += binomialProbability(1000, k, 0.5);
  nearly(total, 1, 1e-9);
});
