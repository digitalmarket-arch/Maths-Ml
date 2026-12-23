// The video box. Nothing is asked from YouTube until the reader taps the box.
import { videoById } from '../../data/videos.js';
import { make } from './html.js';
import { language, pair } from './language.js';
import { icon } from './svg.js';
import { WORDS, aboutMinutes } from './words.js';

// The language that is spoken in a video.
const SPOKEN = { hi: { hi: 'हिंदी', en: 'Hindi' }, en: { hi: 'अंग्रेज़ी', en: 'English' } };

// 1010 seconds as a clock time: 16:50
export function clock(seconds) {
  const two = (n) => String(n).padStart(2, '0');
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return hours ? `${hours}:${two(minutes)}:${two(seconds % 60)}` : `${minutes}:${two(seconds % 60)}`;
}

// Which part to watch: «0:00 से 9:44 तक देखिए (लगभग 10 मिनट)», or only the minutes for a whole video.
export function watchLine({ seconds, from, to }) {
  if (to === undefined) return aboutMinutes(seconds);
  const minutes = aboutMinutes(to - from);
  return {
    hi: `${clock(from)} से ${clock(to)} तक देखिए (${minutes.hi})`,
    en: `Watch from ${clock(from)} to ${clock(to)} (${minutes.en})`,
  };
}

// The address of the player for a reader of this language. It uses YouTube's address without cookies.
export function playerAddress({ id, role, spoken, from, to }, reader) {
  const isList = role === 'playlist';
  const address = new URL(`https://www.youtube-nocookie.com/embed/${isList ? 'videoseries' : id}`);
  const needsCaptions = spoken !== reader; // ask for captions in the reader's language
  const wishes = {
    list: isList ? id : undefined, start: from, end: to, rel: 0, playsinline: 1, hl: reader, autoplay: 1,
    cc_lang_pref: needsCaptions ? reader : undefined, cc_load_policy: needsCaptions ? 1 : undefined,
  };
  for (const [name, value] of Object.entries(wishes)) if (value !== undefined) address.searchParams.set(name, value);
  return address.href;
}

// The address of the video's own page on YouTube.
export function watchAddress({ id, role, from }) {
  if (role === 'playlist') return `https://www.youtube.com/playlist?list=${id}`;
  return `https://www.youtube.com/watch?v=${id}${from === undefined ? '' : `&t=${from}s`}`;
}

// The player itself, made only after a tap.
function makePlayer(video) {
  const player = make('iframe');
  Object.assign(player, {
    src: playerAddress(video, language()), title: video.title, allowFullscreen: true,
    referrerPolicy: 'strict-origin-when-cross-origin',
    allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
  });
  return player;
}

// Fills one <div class="video" data-video="…">.
function fillBox(box) {
  const video = videoById(box.dataset.video);
  const title = make('strong', '', video.title);
  title.lang = /[\u0900-\u097F]/.test(video.title) ? 'hi' : 'en'; // the title as it stands on YouTube
  const length = video.seconds ? ` · ${clock(video.seconds)}` : '';
  const start = make('button', 'video-start', icon('play'), title,
    make('span', '', pair((l) => `${video.maker} · ${WORDS.language[l]}: ${SPOKEN[video.spoken][l]}${length}`)));
  if (video.seconds) start.append(make('span', '', watchLine(video)));
  start.type = 'button';
  start.addEventListener('click', () => {
    const player = makePlayer(video);
    start.replaceWith(player);
    player.focus();
  });

  const notes = make('div', 'video-notes', make('p', '', make('strong', '', WORDS.lookFor, ': '), video.lookFor));
  if (video.hindiAudio) notes.append(make('p', 'small hi', ...hindiSound()));
  const link = make('a', '', WORDS.openOnYoutube, icon('outside'));
  link.href = watchAddress(video);
  notes.append(link);
  box.append(start, notes);
}

// How to switch a video to its Hindi sound, with the signs ⚙ and → drawn as pictures. Only a reader of Hindi needs it.
const HINDI_SOUND = { hi: 'आवाज़ हिंदी में: ⚙ → ऑडियो ट्रैक → हिंदी', en: '' };
function hindiSound() {
  const signs = { '⚙': 'gear', '→': 'arrow' };
  return HINDI_SOUND.hi.split(/(⚙|→)/).map((part) => (signs[part] ? icon(signs[part]) : part));
}

// Fills every video box of the page. Under the last one stands a line for readers who cannot watch.
export function initVideos() {
  const boxes = [...document.querySelectorAll('.video[data-video]')];
  boxes.forEach(fillBox);
  if (language() === 'en') boxes.forEach(moveBehindEnglish);
  boxes.at(-1)?.closest('.piece').append(make('p', 'small', WORDS.withoutVideos));
}

// For a reader of English a video in Hindi stands after the one in English. This happens only while the page opens:
// a player that already runs must not move, because the browser would start it again.
function moveBehindEnglish(box) {
  const next = box.nextElementSibling;
  if (videoById(box.dataset.video).spoken === 'hi' && next?.matches('.video')) next.after(box);
}
