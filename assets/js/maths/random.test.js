import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mulberry32, randomInt, randomNormal, sampleIndex, coinTosses } from './random.js';

test('the same seed gives the same numbers, another seed gives others', () => {
  const a = mulberry32(7), b = mulberry32(7), c = mulberry32(8);
  const first = [a(), a(), a()];
  assert.deepEqual(first, [b(), b(), b()]);
  assert.notDeepEqual(first, [c(), c(), c()]);
});

test('the first three numbers of seed 7, stored from the first run', () => {
  const next = mulberry32(7);
  assert.deepEqual([next(), next(), next()],
    [0.011704753153026104, 0.06195825757458806, 0.97690763277933]);
});

test('every number lies from 0 up to, but not including, 1', () => {
  const next = mulberry32(1);
  for (let i = 0; i < 10000; i++) {
    const r = next();
    assert.ok(r >= 0 && r < 1);
  }
});

test('randomInt reaches both ends and nothing outside', () => {
  const rng = mulberry32(3);
  const seen = new Set();
  for (let i = 0; i < 2000; i++) seen.add(randomInt(rng, 1, 6));
  assert.deepEqual([...seen].sort(), [1, 2, 3, 4, 5, 6]);
});

test('randomNormal has mean near 0 and spread near 1', () => {
  const rng = mulberry32(11);
  const values = Array.from({ length: 20000 }, () => randomNormal(rng));
  const mean = values.reduce((total, v) => total + v, 0) / values.length;
  const variance = values.reduce((total, v) => total + (v - mean) ** 2, 0) / values.length;
  assert.ok(Math.abs(mean) < 0.03);
  assert.ok(Math.abs(variance - 1) < 0.04);
});

test('sampleIndex walks the running total', () => {
  assert.equal(sampleIndex(() => 0, [0.2, 0.3, 0.5]), 0);
  assert.equal(sampleIndex(() => 0.2, [0.2, 0.3, 0.5]), 1);
  assert.equal(sampleIndex(() => 0.49, [0.2, 0.3, 0.5]), 1);
  assert.equal(sampleIndex(() => 0.999999, [0.2, 0.3, 0.5]), 2);
});

test('coinTosses makes one draw for each toss and counts the heads', () => {
  let draws = 0;
  const rng = () => { draws += 1; return draws % 2 === 0 ? 0.9 : 0.1; };
  assert.equal(coinTosses(rng, 10), 5);
  assert.equal(draws, 10);
  assert.equal(coinTosses(() => 0.5, 10), 0, 'heads only when the draw is below pHeads');
  assert.equal(coinTosses(() => 0.5, 10, 0.6), 10);
});
