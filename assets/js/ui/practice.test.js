import test from 'node:test';
import assert from 'node:assert/strict';
import { judge, writeGiven } from './practice.js';

const PART = { answer: 30.5, places: 2, mistakes: [{ value: 3.05, reply: 'rise' }, { value: 30, reply: 'limit' }] };

test('the right answer, written in any way', () => {
  for (const typed of [30.5, 30.50, 30.4999999999999]) assert.equal(judge(PART, typed), 'right');
  assert.equal(judge({ answer: 0.6654, places: 3 }, 0.67), 'right', 'fewer decimals, rounded well');
});

test('a named mistake gets its own name, even when it is close to the answer', () => {
  assert.equal(judge(PART, 3.05), 'rise');
  assert.equal(judge(PART, 30), 'limit');
});

test('the exact answer wins over a mistake that rounds to the same number', () => {
  assert.equal(judge({ answer: 10.5, places: 1, mistakes: [{ value: 10.52, reply: 'near' }] }, 10.5), 'right');
});

test('anything else is "other"', () => {
  assert.equal(judge(PART, 12), 'other');
  assert.equal(judge(PART, NaN), 'other');
});

test('numbers of a question are written without zeros at the end', () => {
  assert.equal(writeGiven(48.050000000000004), '48.05');
  assert.equal(writeGiven(100000), '1,00,000');
  assert.equal(writeGiven('x = 3'), 'x = 3');
});
