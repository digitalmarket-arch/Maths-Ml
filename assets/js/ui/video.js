// The video box. Nothing is asked from YouTube until the reader taps the box.
import { videoById } from '../../data/videos.js';
import { make } from './html.js';
import { icon } from './svg.js';
import { WORDS, aboutMinutes } from './words.js';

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
  return `${clock(from)} से ${clock(to)} तक देखिए (${aboutMinutes(to - from)})`;
}

// The address of the player. It uses YouTube's address without cookies.
export function playerAddress({ id, role, language, from, to }) {
  const isList = role === 'playlist';
  const address = new URL(`https://www.youtube-nocookie.com/embed/${isList ? 'videoseries' : id}`);
  const wishes = {
    list: isList ? id : undefined, start: from, end: to, rel: 0, playsinline: 1, hl: 'hi', autoplay: 1,
    // Ask for Hindi captions where the speaker does not speak Hindi.
    cc_lang_pref: language === 'हिंदी' ? undefined : 'hi', cc_load_policy: language === 'हिंदी' ? undefined : 1,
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
    src: playerAddress(video), title: video.title, allowFullscreen: true,
    referrerPolicy: 'strict-origin-when-cross-origin',
    allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
  });
  return player;
}

// Fills one <div class="video" data-video="…">.
function fillBox(box) {
  const video = videoById(box.dataset.video);
  const title = make('strong', '', video.title);
  if (video.language !== 'हिंदी') title.lang = 'en';
  const start = make('button', 'video-start', icon('play'), title,
    make('span', '', `${video.maker} · ${WORDS.language}: ${video.language}${video.seconds ? ` · ${clock(video.seconds)}` : ''}`));
  if (video.seconds) start.append(make('span', '', watchLine(video)));
  start.type = 'button';
  start.addEventListener('click', () => {
    const player = makePlayer(video);
    start.replaceWith(player);
    player.focus();
  });

  const notes = make('div', 'video-notes', make('p', '', make('strong', '', `${WORDS.lookFor}: `), video.lookFor));
  if (video.hindiAudio) notes.append(make('p', 'small', ...hindiSound()));
  const link = make('a', '', WORDS.openOnYoutube, icon('outside'));
  link.href = watchAddress(video);
  notes.append(link);
  box.append(start, notes);
}

// «आवाज़ हिंदी में: ⚙ → ऑडियो ट्रैक → हिंदी», with the signs drawn as pictures.
function hindiSound() {
  return ['आवाज़ हिंदी में: ', icon('gear'), ' ', icon('arrow'), ' ऑडियो ट्रैक ', icon('arrow'), ' हिंदी'];
}

// Fills every video box of the page. Under the last one stands a line for readers who cannot watch.
export function initVideos() {
  const boxes = [...document.querySelectorAll('.video[data-video]')];
  boxes.forEach(fillBox);
  boxes.at(-1)?.closest('.piece').append(make('p', 'small', WORDS.withoutVideos));
}
