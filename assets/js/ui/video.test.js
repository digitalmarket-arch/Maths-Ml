import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, playerAddress, watchAddress, watchLine } from './video.js';

const ENGLISH = { id: 'abc', language: 'अंग्रेज़ी', seconds: 1010, from: 70, to: 584 };
const WHOLE = { id: 'xyz', language: 'हिंदी', seconds: 435 };

test('seconds become a clock time', () => {
  assert.equal(clock(0), '0:00');
  assert.equal(clock(460), '7:40');
  assert.equal(clock(1010), '16:50');
  assert.equal(clock(3725), '1:02:05');
});

test('the line that says which part to watch', () => {
  assert.equal(watchLine(ENGLISH), '1:10 से 9:44 तक देखिए (लगभग 9 मिनट)');
  assert.equal(watchLine(WHOLE), 'लगभग 7 मिनट');
});

test('the player starts and stops at the stated times', () => {
  const player = new URL(playerAddress(ENGLISH));
  assert.equal(player.origin + player.pathname, 'https://www.youtube-nocookie.com/embed/abc');
  assert.deepEqual(Object.fromEntries(player.searchParams), {
    start: '70', end: '584', rel: '0', playsinline: '1', hl: 'hi', autoplay: '1', cc_lang_pref: 'hi', cc_load_policy: '1',
  });
  assert.deepEqual(Object.fromEntries(new URL(playerAddress(WHOLE)).searchParams), { rel: '0', playsinline: '1', hl: 'hi', autoplay: '1' });
  assert.equal(watchAddress(ENGLISH), 'https://www.youtube.com/watch?v=abc&t=70s');
  assert.equal(watchAddress(WHOLE), 'https://www.youtube.com/watch?v=xyz');
});

test('a playlist has its own address', () => {
  const list = { id: 'PL1', role: 'playlist', language: 'अंग्रेज़ी' };
  const player = new URL(playerAddress(list));
  assert.equal(player.pathname, '/embed/videoseries');
  assert.equal(player.searchParams.get('list'), 'PL1');
  assert.equal(watchAddress(list), 'https://www.youtube.com/playlist?list=PL1');
});
