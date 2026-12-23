import test from 'node:test';
import assert from 'node:assert/strict';
import { clock, playerAddress, watchAddress, watchLine } from './video.js';

const ENGLISH = { id: 'abc', spoken: 'en', seconds: 1010, from: 70, to: 584 };
const HINDI = { id: 'xyz', spoken: 'hi', seconds: 435 };

test('seconds become a clock time', () => {
  assert.equal(clock(0), '0:00');
  assert.equal(clock(460), '7:40');
  assert.equal(clock(1010), '16:50');
  assert.equal(clock(3725), '1:02:05');
});

test('the line that says which part to watch', () => {
  assert.deepEqual(watchLine(ENGLISH), { hi: '1:10 से 9:44 तक देखिए (लगभग 9 मिनट)', en: 'Watch from 1:10 to 9:44 (about 9 minutes)' });
  assert.deepEqual(watchLine(HINDI), { hi: 'लगभग 7 मिनट', en: 'about 7 minutes' });
});

test('the player starts and stops at the stated times', () => {
  const player = new URL(playerAddress(ENGLISH, 'hi'));
  assert.equal(player.origin + player.pathname, 'https://www.youtube-nocookie.com/embed/abc');
  assert.deepEqual(Object.fromEntries(player.searchParams), {
    start: '70', end: '584', rel: '0', playsinline: '1', hl: 'hi', autoplay: '1', cc_lang_pref: 'hi', cc_load_policy: '1',
  });
  assert.equal(watchAddress(ENGLISH), 'https://www.youtube.com/watch?v=abc&t=70s');
  assert.equal(watchAddress(HINDI), 'https://www.youtube.com/watch?v=xyz');
});

test('captions are asked for only when the speaker speaks another language than the reader', () => {
  const wishes = (video, reader) => Object.fromEntries(new URL(playerAddress(video, reader)).searchParams);
  assert.deepEqual(wishes(HINDI, 'hi'), { rel: '0', playsinline: '1', hl: 'hi', autoplay: '1' });
  assert.deepEqual(wishes(HINDI, 'en'), { rel: '0', playsinline: '1', hl: 'en', autoplay: '1', cc_lang_pref: 'en', cc_load_policy: '1' });
  assert.equal(wishes(ENGLISH, 'en').cc_lang_pref, undefined);
});

test('a playlist has its own address', () => {
  const list = { id: 'PL1', role: 'playlist', spoken: 'en' };
  const player = new URL(playerAddress(list, 'hi'));
  assert.equal(player.pathname, '/embed/videoseries');
  assert.equal(player.searchParams.get('list'), 'PL1');
  assert.equal(watchAddress(list), 'https://www.youtube.com/playlist?list=PL1');
});
