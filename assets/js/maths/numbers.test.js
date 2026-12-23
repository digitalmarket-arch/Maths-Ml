import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  roundTo, formatNumber, formatShort, formatPercent, clamp, close, snapTo, parseNumber, sameAnswer,
} from './numbers.js';

test('roundTo rounds a half away from zero, on the written decimal', () => {
  assert.equal(roundTo(2.675, 2), 2.68);
  assert.equal(roundTo(1.005, 2), 1.01);
  assert.equal(roundTo(-0.5), -1);
  assert.equal(roundTo(0.5), 1);
  assert.equal(roundTo(2.4), 2);
  assert.equal(roundTo(-2.675, 2), -2.68);
});

test('roundTo is not fooled by the tail a computer leaves behind', () => {
  assert.equal(roundTo(6.100000000000012, 4), 6.1);
  assert.equal(roundTo(2.4999999999999996), 3);
  assert.equal(roundTo(1e-7, 2), 0);
  assert.equal(roundTo(123456789012345), 123456789012345);
});

test('roundTo never returns minus zero', () => {
  assert.ok(Object.is(roundTo(-0.001, 2), 0));
  assert.ok(Object.is(roundTo(-0), 0));
});

test('formatNumber uses Indian grouping and exactly the asked decimals', () => {
  assert.equal(formatNumber(1234567.5, 1), '12,34,567.5');
  assert.equal(formatNumber(100000), '1,00,000');
  assert.equal(formatNumber(1005), '1,005');
  assert.equal(formatNumber(0.09, 3), '0.090');
  assert.equal(formatNumber(-1234), '\u22121,234');
});

test('formatShort drops trailing zeros and writes the true minus sign', () => {
  assert.equal(formatShort(6.10), '6.1');
  assert.equal(formatShort(6.100000000000012, 4), '6.1');
  assert.equal(formatShort(3.4285714, 2), '3.43');
  assert.equal(formatShort(-9), '\u22129');
  assert.equal(formatShort(-0.0001), '0');
  assert.equal(formatShort(133.055, 4), '133.055');
});

test('formatPercent turns a share into a percentage', () => {
  assert.equal(formatPercent(0.0917), '9.2%');
  assert.equal(formatPercent(0.6827, 2), '68.27%');
});

test('clamp and close', () => {
  assert.equal(clamp(9, 0, 7), 7);
  assert.equal(clamp(-1, 0, 7), 0);
  assert.equal(clamp(3, 0, 7), 3);
  assert.ok(close(0.1 + 0.2, 0.3));
  assert.ok(!close(0.3, 0.31));
  assert.ok(close(0.3, 0.31, 0.02));
});

test('parseNumber reads what a reader may type', () => {
  assert.equal(parseNumber('२०.५'), 20.5);
  assert.equal(parseNumber('1,005'), 1005);
  assert.equal(parseNumber('\u22124'), -4);
  assert.equal(parseNumber('-4'), -4);
  assert.equal(parseNumber('₹1,50,000'), 150000);
  assert.equal(parseNumber(' 30.50 '), 30.5);
  assert.equal(parseNumber('.5'), 0.5);
});

test('parseNumber answers NaN for anything that is not one number', () => {
  for (const text of ['abc', '', ' ', '1e5', '3 मीटर', '1.2.3', '-', '.']) {
    assert.ok(Number.isNaN(parseNumber(text)), `«${text}» should not be read as a number`);
  }
});

test('sameAnswer compares after rounding and accepts fewer decimals', () => {
  assert.ok(sameAnswer(0.665, 0.6652, 3));
  assert.ok(sameAnswer(0.67, 0.665, 3));
  assert.ok(sameAnswer(0.7, 0.665, 3));
  assert.ok(!sameAnswer(0.66, 0.665, 3));
  assert.ok(sameAnswer(30.5, 30.500000000000043, 1));
  assert.ok(!sameAnswer(30, 30.5, 1));
  assert.ok(!sameAnswer(NaN, 30.5, 1));
});

test('sameAnswer does not take a whole number for an answer with decimals', () => {
  assert.ok(!sameAnswer(31, 30.5, 1), '31 is what one gets by rounding too early');
  assert.ok(!sameAnswer(0, 0.3, 2));
  assert.ok(!sameAnswer(1, 0.75, 2));
  assert.ok(sameAnswer(6, 6.0000001, 2), 'an answer that is a whole number is typed as one');
  assert.ok(sameAnswer(16, 16.4, 0), 'where a whole number is asked for, places is 0');
});

test('snapTo puts a dragged value on the nearest step, with no tail', () => {
  assert.equal(snapTo(2.96, 0.1), 3);
  assert.equal(snapTo(0.1 + 0.2, 0.1), 0.3);
  assert.equal(snapTo(5.9 + 0.1, 0.1), 6);
  assert.equal(snapTo(13.6, 1), 14);
  assert.equal(snapTo(2.7, 0.5), 2.5);
  assert.equal(snapTo(-1.26, 0.25), -1.25);
  assert.ok(Object.is(snapTo(-0.01, 0.5), 0));
  let t = 0;
  for (let i = 0; i < 65; i++) t = snapTo(t + 0.1, 0.1);
  assert.equal(t, 6.5);
});
