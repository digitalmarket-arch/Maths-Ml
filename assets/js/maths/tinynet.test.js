import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bandData, makeNet, forward, lossAndSlopes, trainStep, flatten, unflatten, shrink,
} from './tinynet.js';
import { gradient } from './calculus.js';
import { levels } from './bits.js';
import { nearly } from '../../../tests/nearly.js';

test('the 60 points of seed 7', () => {
  const data = bandData(7);
  assert.equal(data.length, 60);
  assert.equal(data.filter((p) => p.colour === 1).length, 30);
  nearly(data.slice(0, 3).map((p) => [...p.x, p.colour]),
    [[-0.9766, -0.8761, 0], [0.9538, 0.3981, 0], [0.0429, -0.1890, 1]], 5e-5);
  for (const { x, colour } of data) {
    const distance = Math.hypot(...x);
    assert.ok(colour === 1 ? distance <= 0.45 : distance >= 0.70);
  }
});

test('the 17 starting numbers of seed 65', () => {
  nearly(flatten(makeNet(65)), [
    -0.7847, -0.2359, 0.2024, 0.4595, -0.3217, -0.5990, 0.9824, 0.7027,
    0, 0, 0, 0,
    0.1379, -0.7181, -0.6008, 0.8538,
    0,
  ], 5e-5);
});

test('flatten and unflatten undo each other', () => {
  const net = makeNet(65);
  assert.deepEqual(unflatten(flatten(net)), net);
});

test('forward gives a probability', () => {
  const { z1, h, z2, p } = forward(makeNet(65), [0.5, -0.5]);
  assert.equal(z1.length, 4);
  assert.ok(h.every((value) => value >= 0));
  assert.ok(p > 0 && p < 1);
  nearly(p, 1 / (1 + Math.exp(-z2)));
});

test('the slopes agree with slopes measured one by one', () => {
  const data = bandData(7), net = makeNet(65);
  const measured = gradient((list) => lossAndSlopes(unflatten(list), data).loss, flatten(net));
  nearly(flatten(lossAndSlopes(net, data).slopes), measured, 1e-6);
});

test('training: the seeded table of the plan', () => {
  const data = bandData(7);
  let net = makeNet(65);
  let last = Infinity;
  const seen = {};
  for (let step = 0; step <= 300; step++) {
    const { loss, accuracy } = lossAndSlopes(net, data);
    assert.ok(loss <= last, `the loss rose at step ${step}`);
    last = loss;
    seen[step] = [Math.round(accuracy * 60), loss];
    net = trainStep(net, data, 1);
  }
  const table = {
    0: [26, 0.7284], 10: [49, 0.5600], 20: [55, 0.4439], 65: [57, 0.2193],
    100: [59, 0.1251], 150: [60, 0.0621], 300: [60, 0.0228],
  };
  for (const [step, [right, loss]] of Object.entries(table)) {
    assert.equal(seen[step][0], right, `right points after ${step} steps`);
    nearly(seen[step][1], loss, 5e-5, `loss after ${step} steps`);
  }
});

test('trainStep leaves the old network alone', () => {
  const net = makeNet(65), before = flatten(net);
  trainStep(net, bandData(7), 1);
  assert.deepEqual(flatten(net), before);
});

test('shrinking the numbers', () => {
  const net = makeNet(65);
  const all = flatten(net);
  assert.deepEqual(flatten(shrink(net, 32)), all.map(Math.fround));
  const small = flatten(shrink(net, 4));
  const step = Math.max(...all.map(Math.abs)) / levels(4);
  small.forEach((value, i) => {
    nearly(value / step, Math.round(value / step), 1e-9);
    assert.ok(Math.abs(value - all[i]) <= step / 2 + 1e-12);
  });
  const byLayer = flatten(shrink(net, 4, 'layer'));
  const stepTwo = Math.max(...all.slice(12).map(Math.abs)) / levels(4);
  nearly(byLayer[15], Math.round(all[15] / stepTwo) * stepTwo);
});
