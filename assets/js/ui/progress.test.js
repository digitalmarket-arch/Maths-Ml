import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS } from '../../data/lessons.js';
import { EMPTY, fromCode, mark, marked, merged, mended, summarise, summary, toCode } from './progress.js';

// Ticks everything of one lesson on one day.
function finish(progress, id, day) {
  let p = progress;
  for (const i of [0, 1, 2]) p = marked(p, id, 'lab', i, day);
  for (const i of [0, 1, 2]) p = marked(p, id, 'quiz', i, day);
  return marked(p, id, 'hand', 'done', day);
}

test('a mark changes one tick and leaves the old progress alone', () => {
  const p = marked(EMPTY, '2-1', 'lab', 1, '2026-12-23');
  assert.deepEqual(p.lessons['2-1'], { lab: [false, true, false], hand: null, quiz: [false, false, false], guess: null, at: '2026-12-23' });
  assert.deepEqual(EMPTY.lessons, {});
});

test('"solution seen" never takes back "done"', () => {
  let p = marked(EMPTY, '2-1', 'hand', 'seen', 'd');
  assert.equal(p.lessons['2-1'].hand, 'seen');
  p = marked(p, '2-1', 'hand', 'done', 'd');
  p = marked(p, '2-1', 'hand', 'seen', 'd');
  assert.equal(p.lessons['2-1'].hand, 'done');
});

test('the summary counts complete lessons and remembers the last place', () => {
  let p = finish(EMPTY, '2-1', '2026-12-20');
  p = marked(p, '1-1', 'lab', 0, '2026-12-22');
  p = marked(p, '1-1', 'last', 'sutra', '2026-12-22');
  const s = summarise(p, '2026-12-23');
  assert.equal(s.done, 1);
  assert.deepEqual(s.lessons['2-1'], { lab: true, hand: 'done', quiz: true, complete: true });
  assert.deepEqual(s.lessons['1-1'], { lab: false, hand: null, quiz: false, complete: false });
  assert.deepEqual(s.lessons['8-3'], { lab: false, hand: null, quiz: false, complete: false });
  assert.deepEqual(s.last, { lesson: '1-1', piece: 'sutra' });
});

test('a lesson finished seven days ago is offered again, not one of six days', () => {
  const p = finish(EMPTY, '2-1', '2026-12-16');
  assert.equal(summarise(p, '2026-12-22').review, null);
  assert.equal(summarise(p, '2026-12-23').review, '2-1');
  const redone = marked(p, '2-1', 'quiz', 0, '2026-12-23');
  assert.equal(summarise(redone, '2026-12-23').review, null);
});

test('the oldest finished lesson is offered first', () => {
  const p = finish(finish(EMPTY, '1-1', '2026-11-10'), '2-1', '2026-11-02');
  assert.equal(summarise(p, '2026-12-23').review, '2-1');
});

test('a progress code goes there and back', () => {
  let p = finish(EMPTY, '2-1', 'd');
  p = marked(p, '8-3', 'hand', 'done', 'd');
  p = marked(p, '1-1', 'hand', 'seen', 'd'); // "seen" is no tick, so it does not travel
  const code = toCode(p);
  assert.match(code, /^[0-9A-Z]{4}(-[0-9A-Z]{4}){5}$/);
  const ticks = fromCode(code);
  assert.deepEqual(ticks, { '2-1': { lab: true, hand: true, quiz: true }, '8-3': { lab: false, hand: true, quiz: false } });
  assert.deepEqual(fromCode(` ${code.toLowerCase().replaceAll('-', ' ')} `), ticks);
});

test('a code for everything finished also works', () => {
  let p = EMPTY;
  for (const l of LESSONS) p = finish(p, l.id, 'd');
  assert.equal(Object.keys(fromCode(toCode(p))).length, 36);
});

test('a wrong code gives null', () => {
  const code = toCode(finish(EMPTY, '2-1', 'd'));
  assert.equal(fromCode(''), null);
  assert.equal(fromCode('नमस्ते'), null);
  assert.equal(fromCode(code.slice(0, -1)), null);
  for (let i = 0; i < code.length; i++) {
    if (code[i] === '-') continue;
    const other = code[i] === '7' ? '8' : '7';
    assert.equal(fromCode(code.slice(0, i) + other + code.slice(i + 1)), null, `sign ${i} changed`);
  }
});

test('a code adds ticks and never takes one away', () => {
  const here = marked(finish(EMPTY, '2-1', '2026-12-01'), '1-1', 'lab', 0, '2026-12-02');
  const there = marked(EMPTY, '1-1', 'hand', 'done', 'd');
  const both = merged(here, fromCode(toCode(there)), '2026-12-23');
  const s = summarise(both, '2026-12-23');
  assert.equal(s.lessons['2-1'].complete, true);
  assert.equal(s.lessons['1-1'].hand, 'done');
  assert.deepEqual(both.lessons['1-1'].lab, [true, false, false]);
  assert.equal(both.lessons['2-1'].at, '2026-12-01');
});

test('damaged progress is mended: what can be read stays, the rest is left out', () => {
  const good = marked(finish(EMPTY, '2-1', '2026-12-01'), '2-1', 'last', 'sutra');
  assert.deepEqual(mended(good), good);
  for (const bad of [null, 5, 'x', [], {}, { lessons: null }, { lessons: 7, last: 3 }]) assert.deepEqual(mended(bad), EMPTY);
  assert.deepEqual(mended({ lessons: { '2-1': {} } }).lessons['2-1'], { lab: [false, false, false], hand: null, quiz: [false, false, false], guess: null, at: null });
  assert.deepEqual(mended({ lessons: { '2-1': { lab: [true], quiz: 'x', hand: 4 }, '9-9': {}, '1-1': null } }).lessons,
    { '2-1': { lab: [true, false, false], hand: null, quiz: [false, false, false], guess: null, at: null } });
  assert.equal(mended({ lessons: {}, last: { lesson: '9-9', piece: 'sutra' } }).last, null, 'a lesson that does not exist');
  assert.equal(mended({ lessons: {}, last: { lesson: '2-1' } }).last, null, 'no piece');
  summarise(mended({ lessons: { '2-1': { lab: [true, true, true], quiz: [true, true, true], hand: 'done' } } }), '2026-12-23'); // must not stop
});

test('without a browser store the site still works from memory', () => {
  mark('2-1', 'lab', 0);
  mark('2-1', 'lab', 1);
  mark('2-1', 'lab', 2);
  assert.equal(summary().lessons['2-1'].lab, true);
});
