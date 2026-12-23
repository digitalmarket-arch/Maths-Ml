// The reader's progress. It is kept only in this browser (localStorage), under one key.
// Shape: { lessons: { '2-1': { lab: [true, false, false], hand: 'done', quiz: [...], guess: '6', at: '2026-12-23' } },
//          last: { lesson: '2-1', piece: 'sutra' } }
import { LESSONS } from '../../data/lessons.js';

const KEY = 'ganit-marg:v1';
const REVIEW_AFTER_DAYS = 7;

export const EMPTY = Object.freeze({ lessons: Object.freeze({}), last: null });

const FRESH = { lab: [false, false, false], hand: null, quiz: [false, false, false], guess: null, at: null };

/* ---------- pure part: progress in, progress out ---------- */

// Whatever the browser had stored, made into good progress: what can be read stays, the rest is left out.
export function mended(data) {
  const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
  const isLesson = (id) => LESSONS.some((lesson) => lesson.id === id);
  const three = (list) => [0, 1, 2].map((i) => Array.isArray(list) && list[i] === true);
  const text = (value) => (typeof value === 'string' ? value : null);
  if (!isObject(data)) return EMPTY;
  const lessons = {};
  for (const [id, saved] of Object.entries(isObject(data.lessons) ? data.lessons : {})) {
    if (!isLesson(id) || !isObject(saved)) continue;
    lessons[id] = { lab: three(saved.lab), hand: text(saved.hand), quiz: three(saved.quiz), guess: text(saved.guess), at: text(saved.at) };
  }
  const isPlace = isObject(data.last) && isLesson(data.last.lesson) && text(data.last.piece);
  return { lessons, last: isPlace ? { lesson: data.last.lesson, piece: data.last.piece } : null };
}

// Progress with one more thing marked.
// piece: 'lab' or 'quiz' with value 0, 1 or 2; 'hand' with 'done' or 'seen'; 'guess' with the guess; 'last' with a section id.
export function marked(progress, lessonId, piece, value, today) {
  if (piece === 'last') return { ...progress, last: { lesson: lessonId, piece: value } };
  const lesson = { ...FRESH, ...progress.lessons[lessonId] };
  if (piece === 'lab' || piece === 'quiz') lesson[piece] = lesson[piece].map((done, i) => done || i === value);
  else if (piece === 'hand') lesson.hand = lesson.hand === 'done' ? 'done' : value;
  else lesson[piece] = value;
  if (piece !== 'guess') lesson.at = today;
  return { ...progress, lessons: { ...progress.lessons, [lessonId]: lesson } };
}

// Whole days from one date text ('2026-12-16') to another.
function daysBetween(from, to) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}

// What the pages show: the three ticks of every lesson, how many are complete, where the reader
// stopped, and which finished lesson is worth repeating (the one that was finished longest ago).
export function summarise(progress, today) {
  const lessons = {};
  let done = 0;
  let review = null;
  for (const { id } of LESSONS) {
    const saved = progress.lessons[id] ?? FRESH;
    const lab = saved.lab.every(Boolean);
    const quiz = saved.quiz.every(Boolean);
    const complete = lab && quiz && saved.hand === 'done';
    lessons[id] = { lab, hand: saved.hand, quiz, complete };
    if (!complete) continue;
    done += 1;
    const old = daysBetween(saved.at, today) >= REVIEW_AFTER_DAYS;
    if (old && (review === null || saved.at < progress.lessons[review].at)) review = id;
  }
  return { lessons, done, last: progress.last ?? null, review };
}

/* ---------- progress code: 36 lessons x 3 ticks as a short text ---------- */

// 32 signs that are hard to mix up (no I, L, O, U). Each sign carries 5 ticks.
const SIGNS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

// Two signs that change when any other sign changes, so that a slip in typing is noticed.
function checkSigns(signs) {
  let sum = 7;
  for (const sign of signs) sum = (sum * 37 + SIGNS.indexOf(sign) + 1) % 1021;
  return SIGNS[Math.floor(sum / 32)] + SIGNS[sum % 32];
}

// Packs the ticks into a text such as 0000-0070-….
export function toCode(progress = load()) {
  const ticks = [];
  for (const { id } of LESSONS) {
    const saved = progress.lessons[id] ?? FRESH;
    ticks.push(saved.lab.every(Boolean), saved.hand === 'done', saved.quiz.every(Boolean));
  }
  let signs = '';
  for (let i = 0; i < ticks.length; i += 5) {
    let number = 0;
    for (let j = 0; j < 5; j++) number = number * 2 + (ticks[i + j] ? 1 : 0);
    signs += SIGNS[number];
  }
  signs += checkSigns(signs);
  return signs.match(/.{4}/g).join('-');
}

// Reads such a text. Gives { '2-1': { lab, hand, quiz }, … } for the lessons with a tick,
// or null when the text is not a progress code.
export function fromCode(text) {
  const signs = text.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  const length = Math.ceil((LESSONS.length * 3) / 5);
  if (signs.length !== length + 2 || [...signs].some((sign) => !SIGNS.includes(sign))) return null;
  if (checkSigns(signs.slice(0, length)) !== signs.slice(length)) return null;
  const ticks = [...signs.slice(0, length)].flatMap((sign) => {
    const number = SIGNS.indexOf(sign);
    return [16, 8, 4, 2, 1].map((place) => Math.floor(number / place) % 2 === 1);
  });
  const found = {};
  LESSONS.forEach(({ id }, i) => {
    const [lab, hand, quiz] = ticks.slice(3 * i, 3 * i + 3);
    if (lab || hand || quiz) found[id] = { lab, hand, quiz };
  });
  return found;
}

// Progress with the ticks of a code added. A tick is never removed.
export function merged(progress, ticks, today) {
  let result = progress;
  for (const [id, tick] of Object.entries(ticks)) {
    const saved = { ...FRESH, ...progress.lessons[id] };
    const all = [true, true, true];
    result = { ...result, lessons: { ...result.lessons, [id]: {
      ...saved,
      lab: tick.lab ? all : saved.lab,
      hand: tick.hand ? 'done' : saved.hand,
      quiz: tick.quiz ? all : saved.quiz,
      at: saved.at ?? today,
    } } };
  }
  return result;
}

/* ---------- the browser part: reading and writing ---------- */

let memory = EMPTY; // used when the browser does not let the site store anything
let stored = true;

// Today's date as '2026-12-23', by the reader's own clock.
function todayText() {
  const now = new Date();
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

// The saved text, or null when there is none or the browser refuses.
function readStore() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    stored = false;
    return null;
  }
}

// The saved progress, or an empty one.
export function load() {
  const text = readStore();
  if (text === null || !stored) return memory;
  try {
    return mended(JSON.parse(text));
  } catch {
    return EMPTY;
  }
}

function save(progress) {
  memory = progress;
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    stored = false;
  }
}

// Marks one thing as done: mark('2-1', 'lab', 0).
export function mark(lessonId, piece, value) {
  save(marked(load(), lessonId, piece, value, todayText()));
  if (piece !== 'last' && typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('progress'));
}

// What the pages show, from the saved progress.
export function summary() {
  return summarise(load(), todayText());
}

// Adds a progress code to the saved progress. False when the text is not a code.
export function addCode(text) {
  const ticks = fromCode(text);
  if (!ticks) return false;
  save(merged(load(), ticks, todayText()));
  document.dispatchEvent(new CustomEvent('progress'));
  return true;
}

// False when this browser does not let the site keep anything.
export function canStore() {
  readStore();
  return stored;
}
