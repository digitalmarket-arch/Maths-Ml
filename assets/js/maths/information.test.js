import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  softmax, surpriseBits, entropyBits, logLoss, squaredError, questionsNeeded,
} from './information.js';
import { nearly } from '../../../tests/nearly.js';
import { sum } from './statistics.js';

test('softmax of 2, 1, 0 at three temperatures', () => {
  nearly(softmax([2, 1, 0]), [0.6652, 0.2447, 0.0900], 5e-5);
  nearly(softmax([2, 1, 0], 0.5), [0.8668, 0.1173, 0.0159], 5e-5);
  nearly(softmax([2, 1, 0], 2), [0.5065, 0.3072, 0.1863], 5e-5);
});

test('softmax: the parts add up to 1 and big scores do not overflow', () => {
  nearly(sum(softmax([3, -2, 0.5])), 1);
  nearly(softmax([1000, 1000]), [0.5, 0.5]);
  nearly(softmax([5, 4, 3]), softmax([2, 1, 0]), 1e-12);
});

test('surprise and entropy in bits', () => {
  assert.equal(surpriseBits(0.5), 1);
  assert.equal(surpriseBits(1 / 8), 3);
  assert.equal(entropyBits([0.5, 0.5]), 1);
  nearly(entropyBits([0.9, 0.1]), 0.4689955936, 1e-9);
  nearly(entropyBits(Array(16).fill(1 / 16)), 4);
  assert.equal(entropyBits([1, 0]), 0, 'a certain result carries no surprise');
});

test('loss of the right answer', () => {
  nearly([logLoss(0.9), logLoss(0.25), logLoss(0.01)], [0.10536, 1.38629, 4.60517], 5e-6);
  assert.equal(squaredError(2, 3), 1);
  assert.equal(squaredError(5, 2), 9);
});

test('yes/no questions needed', () => {
  assert.equal(questionsNeeded(16), 4);
  assert.equal(questionsNeeded(32), 5);
  assert.equal(questionsNeeded(17), 5);
  assert.equal(questionsNeeded(1), 0);
});
