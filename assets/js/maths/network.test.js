import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  neuronStep, chainForward, chainBackward, layerParameters, countParameters, attentionWeights, attend,
} from './network.js';
import { gradient } from './calculus.js';
import { nearly } from '../../../tests/nearly.js';

test('one full training step of one neuron', () => {
  const step = neuronStep({ x: 2, w: 0.5, b: 1, target: 3, rate: 0.05 });
  assert.equal(step.z, 2);
  assert.equal(step.loss, 1);
  assert.equal(step.slopeW, -4);
  assert.equal(step.slopeB, -2);
  nearly([step.newW, step.newB, step.newZ, step.newLoss], [0.7, 1.1, 2.5, 0.25]);
});

const CHAIN = { x: 1, w1: 2, b1: 1, w2: 0.5, b2: 0, target: 2 };

test('two neurons in a row, forwards', () => {
  assert.deepEqual(chainForward(CHAIN), { z1: 3, h: 3, y: 1.5, loss: 0.25 });
});

test('two neurons in a row, backwards', () => {
  const back = chainBackward(CHAIN);
  nearly([back.dY, back.dW2, back.dB2, back.dH, back.dZ1, back.dW1, back.dB1],
    [-1, -3, -1, -0.5, -0.5, -0.5, -0.5]);
  assert.equal(back.loss, 0.25);
});

test('the backward slopes agree with slopes measured one by one', () => {
  const back = chainBackward(CHAIN);
  const measured = gradient(
    ([w1, b1, w2, b2]) => chainForward({ ...CHAIN, w1, b1, w2, b2 }).loss, [2, 1, 0.5, 0]);
  nearly(measured, [back.dW1, back.dB1, back.dW2, back.dB2], 1e-6);
});

test('the backward slopes also agree when the input is not 1', () => {
  const chain = { x: 3, w1: 0.5, b1: -1, w2: 2, b2: 1, target: 4 };
  const back = chainBackward(chain);
  const measured = gradient(([w1, b1, w2, b2]) => chainForward({ ...chain, w1, b1, w2, b2 }).loss, [0.5, -1, 2, 1]);
  nearly(measured, [back.dW1, back.dB1, back.dW2, back.dB2], 1e-6);
});

test('a closed ReLU passes no slope back', () => {
  const shut = chainBackward({ ...CHAIN, w1: -2 });
  assert.equal(shut.z1, -1);
  assert.equal(shut.loss, 4);
  assert.equal(Math.abs(shut.dW1), 0);
  assert.equal(Math.abs(shut.dB1), 0);
});

test('counting parameters', () => {
  assert.equal(layerParameters(3, 4), 16);
  assert.equal(countParameters([2, 4, 1]), 17);
  assert.equal(countParameters([5]), 0);
});

test('attention of one query over three keys', () => {
  const { scores, weights } = attentionWeights([1, 0], [[1, 0], [0, 1], [1, 1]]);
  nearly(scores, [Math.SQRT1_2, 0, Math.SQRT1_2]);
  nearly(weights, [0.4011, 0.1978, 0.4011], 5e-5);
});

test('what attention takes from the values', () => {
  const keys = [[1, 0], [0, 1], [1, 1]];
  const { mixed, weights } = attend([1, 0], keys, keys);
  nearly(mixed, [weights[0] + weights[2], weights[1] + weights[2]]);
});
