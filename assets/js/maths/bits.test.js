import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  toBits, fromBits, valuesWithBits, asFloat32, asFloat16, levels, roundHalfAway, quantizeOne,
  quantizeList, quantizeInGroups, GB, bytesForWeights, largestModel, bitsPerWeight,
  kvBytesPerToken, kvCacheBytes,
} from './bits.js';
import { nearly } from '../../../tests/nearly.js';

test('a number as a row of switches, and back', () => {
  assert.deepEqual(toBits(5), [0, 0, 0, 0, 0, 1, 0, 1]);
  assert.deepEqual(toBits(5, 4), [0, 1, 0, 1]);
  assert.equal(fromBits([1, 1, 1, 1, 1, 1, 1, 1]), 255);
  for (let n = 0; n < 256; n++) assert.equal(fromBits(toBits(n)), n);
  assert.equal(valuesWithBits(8), 256);
});

test('0.1 is stored only nearly', () => {
  assert.equal(asFloat32(0.1), 0.100000001490116119384765625);
  assert.equal(asFloat16(0.1), 0.0999755859375);
});

test('16-bit floats: ends, ties and the smallest numbers', () => {
  assert.equal(asFloat16(0), 0);
  assert.equal(asFloat16(1), 1);
  assert.equal(asFloat16(-2.5), -2.5);
  assert.equal(asFloat16(65504), 65504, 'the largest 16-bit float');
  assert.equal(asFloat16(65519), 65504);
  assert.equal(asFloat16(65520), Infinity);
  assert.equal(asFloat16(-65520), -Infinity);
  assert.equal(asFloat16(2049), 2048, 'a tie goes to the even one');
  assert.equal(asFloat16(2051), 2052, 'a tie goes to the even one');
  assert.equal(asFloat16(2 ** -24), 2 ** -24, 'the smallest one');
  assert.equal(asFloat16(2 ** -26), 0);
  assert.ok(Number.isNaN(asFloat16(NaN)));
});

test('steps on each side of zero', () => {
  assert.equal(levels(8), 127);
  assert.equal(levels(4), 7);
  assert.equal(levels(2), 1);
  assert.equal(roundHalfAway(2.5), 3);
  assert.equal(roundHalfAway(-2.5), -3);
});

test('0.30 in 8 bits and in 4 bits', () => {
  nearly(quantizeOne(0.30, 8).value, 38 / 127);
  nearly(quantizeOne(0.30, 4).value, 2 / 7);
  assert.equal(quantizeOne(0.30, 4).code, 2);
  nearly(quantizeOne(0.30, 4).step, 1 / 7);
  assert.equal(quantizeOne(5, 4).code, 7, 'a number beyond the end stays at the end');
  assert.equal(quantizeOne(-5, 4).code, -7);
});

test('a whole list with one scale', () => {
  const out = quantizeList([0.3, -0.7, 0.05, 0.7], 4);
  assert.equal(out.maxAbs, 0.7);
  nearly(out.step, 0.1);
  nearly(out.values, [0.3, -0.7, 0.1, 0.7]);
  nearly(out.meanSquaredError, 0.0025 / 4);
  assert.equal(out.distinct, 4);
});

test('a list of zeros stays zeros', () => {
  const out = quantizeList([0, 0], 4);
  assert.deepEqual(out.values, [0, 0]);
  assert.equal(out.meanSquaredError, 0);
});

test('groups keep a giant from spoiling its far neighbours', () => {
  const list = [0.1, -0.2, 0.3, 0.1, 3, 0.2, -0.1, 0.3];
  const one = quantizeList(list, 4), grouped = quantizeInGroups(list, 4, 4);
  assert.ok(grouped.meanSquaredError < one.meanSquaredError);
  assert.deepEqual(grouped.scales, [0.3, 3]);
  assert.equal(grouped.values.length, list.length);
});

test('memory for the weights of a model', () => {
  assert.deepEqual([32, 16, 8, 4].map((bits) => bytesForWeights(7e9, bits) / GB), [28, 14, 7, 3.5]);
  assert.equal(largestModel(2 * GB, 4), 4000000000);
  assert.equal(bitsPerWeight(32, 4), 4.5);
  assert.equal(bytesForWeights(2, 32), 8, 'the home machine keeps w and b in 8 bytes');
});

test('memory for the conversation', () => {
  const shape = { layers: 32, kvHeads: 32, headSize: 128 };
  assert.equal(kvBytesPerToken(shape), 524288);
  assert.equal(kvBytesPerToken({ layers: 16, kvHeads: 8, headSize: 64, bytesEach: 2 }), 32768);
  assert.equal(kvCacheBytes({ ...shape, tokens: 4096, bytesEach: 2 }), 2147483648);
});
