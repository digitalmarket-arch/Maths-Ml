// The home page: draws the small machine and joins it to the page. Its numbers come from machine.js.
import { HOME } from '../assets/js/maths/learn.js';
import { clamp, formatShort } from '../assets/js/maths/numbers.js';
import { makeHandle } from '../assets/js/ui/drag.js';
import { both, makeButton } from '../assets/js/ui/html.js';
import { inLanguage } from '../assets/js/ui/language.js';
import { drawShortRoad, partName, partPlace } from '../assets/js/ui/map.js';
import { lessMotion, ticker, tween } from '../assets/js/ui/motion.js';
import { initPage } from '../assets/js/ui/page.js';
import { initReadouts } from '../assets/js/ui/readout.js';
import { makeStage } from '../assets/js/ui/stage.js';
import { el, errorBar, freeLabel, icon, label, marker } from '../assets/js/ui/svg.js';
import { initTasks } from '../assets/js/ui/tasks.js';
import { WORDS } from '../assets/js/ui/words.js';
import { GIVEN, LIGHTS, N, START, TASKS, derive, errorText, moved, pressed, readings, settled } from './machine.js';
import { initVisit } from './visit.js';

const GLIDE = 250; // milliseconds in which the line glides to its new place
const PAUSE = 400; // milliseconds between two steps when the machine runs by itself
const TILT = 2; // the handle of w sits on the line at x = 2

const find = (selector) => document.querySelector(selector);
const numbers = N();

initPage({ numbers });
initVisit();
drawShortRoad(find('.short-road'));

let state = START;
let shown = START; // the line in the picture, on its way to `state`
let before = null; // the line before the last move: it stays faintly visible

/* ---------- the picture ---------- */

const st = makeStage(find('.stage svg'), {
  x: [-3, 3], y: [0, 24], grid: { x: 1, y: 6 }, names: { y: { hi: 'लीड', en: 'leads' } }, format: { x: null },
  area: (width, height) => ({ left: 34, top: 26, right: width - 30, bottom: height - 48 }),
});
const layers = {
  inputs: st.layer('inputs'), bars: st.layer('bars', { clip: true }), line: st.layer('line', { clip: true }), arrows: st.layer('arrows'),
};

// Where the two handles are, for a line with these numbers.
const placeOfB = ({ b }) => [0, b];
const placeOfW = ({ w, b }) => [TILT, TILT * w + b];

const handles = [
  makeHandle(st, {
    role: 'param', label: 'b', at: () => placeOfB(shown), move: (x, y) => set(moved(state, { b: y })), onStart: byHand,
    limits: { y: [GIVEN.b.from, GIVEN.b.to] }, keys: { step: GIVEN.b.step, big: 5 }, say: () => `b = ${readings(state).b}`,
  }),
  makeHandle(st, {
    role: 'param', label: 'w', at: () => placeOfW(shown), move: (x, y) => set(moved(state, { w: (y - state.b) / TILT })), onStart: byHand,
    limits: { get y() { return [GIVEN.w.from, GIVEN.w.to].map((w) => TILT * w + state.b); } },
    keys: { step: TILT * GIVEN.w.step, big: 4 }, say: () => `w = ${readings(state).w}`,
  }),
];
layers.names = st.layer('handles').appendChild(el('g', { 'aria-hidden': 'true' })); // the letters w and b
layers.dots = st.layer('dots');

function draw() {
  const { X, Y, box } = st;
  for (const layer of Object.values(layers)) layer.replaceChildren();
  drawInputs();

  const straight = ({ w, b }) => `M${X(-3)} ${Y(b - 3 * w)}L${X(3)} ${Y(b + 3 * w)}`;
  if (before) layers.line.append(el('path', { d: straight(before), class: 'line is-output ghost' }));
  layers.line.append(el('path', { d: straight(shown), class: 'line is-output' }));
  for (const [x, y] of HOME) {
    layers.bars.append(errorBar(X(x), Y(shown.w * x + shown.b), Y(y)));
    layers.dots.append(marker('data', X(x), Y(y)));
  }

  const name = st.svg.querySelector('.axis-names text').getBBox(); // «लीड»; the note stands beside it
  label(layers.inputs, { hi: 'काल्पनिक संख्याएँ', en: 'made-up numbers' }, name.x + name.width + 14, 18, { hand: true });
  const { next } = derive({ ...shown, trail: state.trail });
  drawHandle('b', placeOfB(shown), placeOfB(next));
  drawHandle('w', placeOfW(shown), placeOfW(next));
  if (settled(shown)) label(layers.arrows, { hi: 'ढाल लगभग 0', en: 'slope almost 0' }, X(0) - 16, Y(shown.b) - 7, { role: 'slope', anchor: 'end' });
  for (const handle of handles) handle.update();
}

// The axis of the spend: rupees, and under them the same days as x.
function drawInputs() {
  const { X, box } = st;
  const wide = X(1) - X(0) > 60; // room for every number, not only for each second one
  const tick = (text, x, y, look = '') => layers.inputs.append(el('text', { x, y, class: `tick-label ${look}`, 'text-anchor': 'middle' }, text));
  for (let x = -3; x <= 3; x++) {
    if (wide || x % 2 === 0) tick(`₹${formatShort(1000 * (x + 4))}`, X(x), box.bottom + 24, 'is-ink');
    tick(`${x === -3 ? 'x = ' : ''}${formatShort(x)}`, X(x), box.bottom + 43);
  }
  const spend = inLanguage({ hi: 'खर्च', en: 'spend' });
  if (wide) tick(spend, box.right - 20, box.bottom - 7);
  else tick(spend, box.right + 6, box.bottom + 24);
  const average = [inLanguage({ hi: 'औसत खर्च', en: 'average spend' }), `₹${numbers.averageSpend} (x = 0)`];
  for (const [i, text] of (wide ? [average.join(' ')] : average).entries()) {
    label(layers.inputs, text, X(0) - 7, box.top + 17 + 19 * i, { anchor: 'end' }).classList.add('axis-name');
  }
}

// The letter of a handle, and an arrow to the place where the next step will put it.
function drawHandle(name, [x, y], [, nextY]) {
  const { X, Y, box } = st;
  const [at, tip] = [y, nextY].map((value) => clamp(Y(value), box.top, box.bottom));

  // The letter stands on the side that the line leaves free. Outside the picture the value and a small arrow stand with it.
  const out = Math.sign(at - Y(y)); // 1 above the picture, −1 below it
  const under = out > 0 || (!out && shown.w > 0 && at < box.bottom - 22);
  const text = out ? `${name}: ${formatShort(shown[name])}` : name;
  const places = out ? [[14, out > 0 ? 28 : -14], [14, -26]] : [[14, under ? 18 : -4], [14, under ? -4 : 18]];
  freeLabel(layers.names, text, [X(x), at], places, { role: 'param' });
  if (out) layers.names.append(el('path', { d: `M${X(x) + 16} ${at + 11 * out}l6 ${-6 * out}l6 ${6 * out}`, class: 'line is-param' }));

  if (settled(shown) || Math.abs(tip - at) < 0.1) return;
  const back = tip < at ? 7 : -7;
  layers.arrows.append(
    el('path', { d: `M${X(x) - 18} ${at}V${tip}`, class: 'line is-slope' }),
    el('path', { d: `M${X(x) - 22.5} ${tip + back}l4.5 ${-back}l4.5 ${back}`, class: 'line is-slope is-whole' }));
}

/* ---------- one flow for every change ---------- */

const show = initReadouts(find('.readouts > div'));
const slopes = document.querySelectorAll('.slopes [data-live]');
const trail = find('.trail');
const whatErrorIs = [...trail.childNodes]; // the words that the page holds, in both languages

const tasks = initTasks(find('.tasks'), { tasks: TASKS, inOrder: false });

let smallest = derive(START).error; // the smallest error reached by hand, for the line of task 1

// The numbers change at once; the line may glide to its new place.
let stopGliding = () => {};
function set(next, glide = 0) {
  stopGliding();
  const from = shown;
  state = next;
  stopGliding = tween(glide, (part) => {
    const between = (name) => from[name] + (state[name] - from[name]) * part;
    shown = part === 1 ? state : { w: between('w'), b: between('b') };
    draw();
  });
  writeNumbers();
}

function writeNumbers() {
  const texts = readings(state);
  const d = derive(state);
  show(texts);
  for (const place of slopes) place.textContent = texts[place.dataset.live];
  if (d.steps === 0 && d.error < smallest) {
    smallest = d.error;
    for (const place of find('[data-task]').querySelectorAll('[data-live]')) place.textContent = texts.error;
  }
  drawTrail();
  tasks.check(state, d);
}

// The line under the numbers: first what the error is, then its value after every press.
function drawTrail() {
  if (state.trail.length === 1) {
    trail.replaceChildren(...whatErrorIs);
    return;
  }
  const last = state.trail.slice(-Math.max(3, Math.floor(trail.clientWidth / 82)));
  const values = last.flatMap((error, i) => (i ? [icon('arrow'), errorText(error)] : [errorText(error)]));
  trail.replaceChildren(last.length < state.trail.length ? '… ' : '', ...values);
}

/* ---------- the buttons ---------- */

const [stepButton, runButton] = document.querySelectorAll('.controls .button');
const runWords = [...runButton.childNodes];
let running = null;

function step(who = {}) {
  before = state;
  set(pressed(state, who), GLIDE);
}

function stop() {
  running?.stop();
  running = null;
  runButton.replaceChildren(...runWords);
  runButton.style.minWidth = '';
}

// The reader takes the machine in hand: it stops running, and no door lights it any more.
function byHand() {
  stop();
  openDoor(null);
  before = state;
}

stepButton.addEventListener('click', () => {
  byHand();
  step();
});
runButton.addEventListener('click', () => {
  if (running) {
    stop();
    return;
  }
  byHand();
  if (lessMotion()) { // nothing may move by itself, so the machine goes to the end at once
    let end = pressed(state, { byItself: true });
    while (!settled(end)) end = pressed(end, { byItself: true });
    set(end);
    return;
  }
  runButton.style.minWidth = `${runButton.offsetWidth}px`; // the shorter word must not make the button shrink
  runButton.replaceChildren(...both(WORDS.pause));
  step({ byItself: true });
  running = ticker(PAUSE, () => {
    if (settled(state)) stop();
    else step({ byItself: true });
  });
});
find('.readouts').append(makeButton('button', WORDS.reset, () => {
  byHand();
  before = null;
  set(START);
}, 'again'));

/* ---------- the doors ---------- */

const doors = [...document.querySelectorAll('.door')];

// Lights the parts of the picture that belong to a door. Without a door everything is as usual.
function openDoor(door) {
  const parts = door ? LIGHTS[door.value] : null;
  st.light(parts);
  find('.saved').classList.toggle('is-lit', Boolean(parts?.includes('numbers')));
  for (const one of doors) one.classList.toggle('is-lit', one === door);
}

for (const door of doors) {
  for (const event of ['click', 'focus', 'pointerenter']) door.addEventListener(event, () => openDoor(door));
}
find('.doors').addEventListener('pointerleave', () => openDoor(null));
for (const link of document.querySelectorAll('.doors [data-part]')) {
  link.replaceChildren(...both(partName(link.dataset.part)));
  link.href = `#${partPlace(link.dataset.part)}`;
}

st.onResize(draw);
set(START);
