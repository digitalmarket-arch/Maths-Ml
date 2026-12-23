// Lesson 2.1: draws the experiment and joins it to the page. Its numbers come from lesson.js.
import { derivative } from '../../assets/js/maths/calculus.js';
import { formatShort } from '../../assets/js/maths/numbers.js';
import { makeChips } from '../../assets/js/ui/chips.js';
import { makeHandle } from '../../assets/js/ui/drag.js';
import { setValues } from '../../assets/js/ui/formula.js';
import { makeButton } from '../../assets/js/ui/html.js';
import { initLessonPage } from '../../assets/js/ui/lesson-page.js';
import { tween } from '../../assets/js/ui/motion.js';
import { initReadouts } from '../../assets/js/ui/readout.js';
import { makeStage } from '../../assets/js/ui/stage.js';
import { makeStepper } from '../../assets/js/ui/stepper.js';
import { el, freeLabel, hideCovered, label, marker, stair } from '../../assets/js/ui/svg.js';
import { initTasks } from '../../assets/js/ui/tasks.js';
import { WORDS } from '../../assets/js/ui/words.js';
import { GIVEN, N, PRACTICE, START, STEPS, TASKS, WITNESS, derive, formulaValues, readings, trip, visit } from './lesson.js';

const { guess } = initLessonPage({ lessonId: '2-1', numbers: N(), practice: PRACTICE.make });

let state = START;
let gap = START.h; // the h of the picture: Q slides there, while the numbers have already arrived
let before = null; // the state before the last move; its line stays faintly visible
let named = null; // the line that a step names: 'secant' or 'tangent'
let stripWanted = false; // a step asks for the lower graph before task 1 has opened it

/* ---------- two graphs with one time axis ---------- */

const ride = makeStage(document.getElementById('trip'), {
  x: [0, 8], y: [0, 25], grid: { x: 1, y: 5 },
  names: { x: { hi: 'समय t (सेकंड)', en: 'time t (sec)' }, y: { hi: 'दूरी s (मीटर)', en: 'distance s (metres)' } },
  area: (width, height) => ({ left: 34, top: 26, right: width - 12, bottom: height - 26 }),
});
const speed = makeStage(document.getElementById('speed'), {
  x: [0, 8], y: [0, 10], grid: { x: 1, y: 5 }, format: { x: null },
  names: { y: { hi: 'ढाल = चाल (मीटर प्रति सेकंड)', en: 'slope = speed (metres per second)' } },
  area: (width, height) => ({ left: 34, top: 24, right: width - 12, bottom: height - 8 }),
});
const layers = {
  guide: ride.layer('guide'), ghost: ride.layer('ghost', { clip: true }), curve: ride.layer('curve', { clip: true }),
  secant: ride.layer('secant', { clip: true }), tangent: ride.layer('tangent', { clip: true }), stair: ride.layer('stair'),
  notes: ride.layer('notes'), lens: ride.layer('lens'), points: ride.layer('points'), strip: speed.layer('strip'),
};

/* ---------- controls and texts ---------- */

const show = initReadouts(document.querySelector('.readouts > div'));

const handle = makeHandle(ride, {
  role: 'input', label: { hi: 'बिंदु P', en: 'point P' }, at: () => [state.t, trip(state.t)], move: (t) => set({ t }), onStart: byHand,
  limits: { x: [0, 7] }, snap: { x: 0.1 }, keys: { step: 0.1, big: 1 },
  say: () => ({ hi: `t = ${formatShort(state.t, 1)} सेकंड`, en: `t = ${formatShort(state.t, 1)} ${state.t === 1 ? 'second' : 'seconds'}` }),
});
const chips = makeChips(document.getElementById('gaps'), {
  label: { hi: 'h, सेकंड में', en: 'h, in seconds' }, value: START.h, onPick(h) { byHand(); set({ h }); },
  options: GIVEN.gaps.map((h, i) => ({ value: h, text: i ? formatShort(h, 3) : `h = ${formatShort(h)}` })),
});
document.querySelector('.readouts').append(makeButton('button', WORDS.reset, () => {
  byHand();
  before = null;
  stripWanted = false;
  set(START);
}, 'again'));

const tasks = initTasks(document.querySelector('.tasks'), {
  tasks: TASKS, witness: WITNESS, lessonId: '2-1', onDone: () => draw(), apply(patch) { byHand(); set(patch); },
});
const steps = STEPS.map((step, i) => (i === 4 ? { ...step, pick: () => guess() ?? 'none' } : step));
makeStepper(document.querySelector('.stepper'), {
  steps,
  onStep(step) {
    byHand();
    named = step.line ?? null;
    stripWanted ||= Boolean(step.light?.includes('strip'));
    tasks.quietly(() => set(step.state));
    light(step.light);
  },
});

/* ---------- one flow for every change ---------- */

function set(patch) {
  state = visit(state, patch);
  update();
}

function update() {
  slideTo(state.h);
  handle.update();
  chips.set(state.h);
  show(readings(state));
  setValues(formulaValues(state));
  tasks.check(state, derive(state));
}

// The reader moves something: the old line becomes the faint one, and a step no longer rules the picture.
function byHand() {
  before = state;
  named = null;
  light(null);
}

function light(names) {
  ride.light(names);
  speed.light(names);
}

// Draws the picture. When h has changed, Q slides along the curve to its new place.
let stopSliding = () => {};
function slideTo(h) {
  stopSliding();
  if (gap === h) {
    draw();
    return;
  }
  const from = gap;
  stopSliding = tween(350, (part) => {
    gap = part === 1 ? h : from + (h - from) * part;
    draw();
  });
}

/* ---------- the picture ---------- */

function draw() {
  const d = derive({ ...state, h: gap });
  for (const layer of Object.values(layers)) layer.replaceChildren();
  if (gap <= 0.1) drawLens(d); // first, so that the names of the ride keep clear of its words
  drawRide(d);
  drawStrip(d);
  document.querySelector('.two-graphs').classList.toggle('is-open', stripWanted || tasks.isDone(0));
}

// The straight line through one point of the ride with a given slope, across the whole graph.
function across([t, s], slope, look = '') {
  const path = `M${ride.X(0)} ${ride.Y(s - slope * t)}L${ride.X(8)} ${ride.Y(s + slope * (8 - t))}`;
  return el('path', { d: path, class: `line is-slope ${look}` });
}

function drawRide({ p, q, run, rise, slope }) {
  const { X, Y, box } = ride;
  const [px, py, qx, qy] = [X(p[0]), Y(p[1]), X(q[0]), Y(q[1])];

  layers.guide.append(el('path', { d: `M${px} ${py}V${Y(0)}`, class: 'line is-input' }));
  layers.curve.append(el('path', { d: ride.curve(trip), class: 'line is-output' }));
  if (before && (before.t !== state.t || before.h !== state.h)) {
    const old = derive(before);
    layers.ghost.append(across(old.p, old.slope, 'ghost'));
  }

  // The line through P and Q, or the line that touches the curve at P.
  if (named === 'tangent') {
    const touch = derivative(trip, p[0]);
    layers.tangent.append(across(p, touch, 'is-whole'));
    label(layers.points, { hi: 'स्पर्श रेखा', en: 'tangent line' }, X(p[0] + (12 - p[1]) / touch) + 12, Y(12) + 5, { role: 'slope' });
  } else layers.secant.append(across(p, slope));
  if (named === 'secant') {
    label(layers.points, { hi: 'छेदक रेखा', en: 'secant line' }, X(p[0] + (24 - p[1]) / slope) - 12, Y(24) + 5, { role: 'slope', anchor: 'end' });
  }

  // The staircase from P to Q: h along, then the difference in distance.
  if (qx - px >= 1) layers.stair.append(stair(px, py, qx, qy));
  if (run > 0.1) {
    const below = py + 22 < box.bottom; // near the lower edge the letter stands above its line
    label(layers.stair, 'h', below ? (px + qx) / 2 : qx - 10, below ? py + 18 : py - 3, { role: 'slope', anchor: 'middle' });
    if (py - qy > 6) nameOfRise(qx, (py + qy) / 2, py);
  }

  layers.points.append(el('circle', { cx: qx, cy: qy, r: 5, class: 'mark mark-near' }));
  freeLabel(layers.points, 'P', [px, py], [[-9, -11], [10, 24]], { role: 'input' });
  if (qx - px >= 14) freeLabel(layers.points, 'Q', [qx, qy], [[-8, -9], [8, -11]], { role: 'input' });

  const notes = [
    [{ hi: 'तेज़ होती है', en: 'speeding up' }, 2.7, 3], [{ hi: 'ब्रेक', en: 'braking' }, 4.7, 15], [{ hi: 'खड़ी है', en: 'stopped' }, 6.3, 20],
  ].map(([text, t, s]) => label(layers.notes, text, X(t), Y(s), { hand: true }));
  for (const note of notes) stepAside(note, px);
  hideCovered(notes);
}

// Moves a note to one side of the thin line under P.
function stepAside(note, px) {
  const { x, width } = note.getBBox();
  if (px < x - 4 || px > x + width + 4) return;
  note.setAttribute('x', px + 8 + width < ride.box.right ? px + 8 : px - 8 - width);
}

// «दूरी का अंतर» stands beside the upright piece of the staircase, a little higher when the name of the axis is
// in the way, or under the staircase when the edge is near.
function nameOfRise(x, middle, foot) {
  const words = { hi: 'दूरी का अंतर', en: 'change in distance' };
  const beside = freeLabel(layers.stair, words, [x, middle], [[8, 5], [8, -3], [8, -11]], { role: 'slope' });
  if (!beside) label(layers.stair, words, ride.box.right, foot + 38, { role: 'slope', anchor: 'end' });
}

// The round lens: the curve and the line around P, enlarged so that Q stays a quarter of the lens away.
function drawLens({ p, q, slope }) {
  const { left, top, bottom } = ride.box;
  const r = Math.min(48, (bottom - top) * 0.31);
  const [cx, cy] = [left + r + 4, top + r + 4];
  const second = ride.X(1) - ride.X(0);
  const metre = ride.Y(0) - ride.Y(1);
  const zoom = r / 2 / Math.hypot((q[0] - p[0]) * second, (q[1] - p[1]) * metre);
  const place = (t, s) => [cx + (t - p[0]) * second * zoom, cy - (s - p[1]) * metre * zoom];

  let curve = '';
  for (let side = -r; side <= r; side += 2) {
    const t = p[0] + side / second / zoom;
    if (t >= 0) curve += `${curve ? 'L' : 'M'}${place(t, trip(t)).join(' ')}`;
  }
  const ends = [-r, r].map((side) => side / second / zoom).map((t) => place(p[0] + t, p[1] + slope * t).join(' '));
  const [qx, qy] = place(...q);

  layers.lens.append(
    el('clipPath', { id: 'lens-cut' }, el('circle', { cx, cy, r })),
    el('circle', { cx, cy, r, class: 'lens' }),
    el('g', { 'clip-path': 'url(#lens-cut)' },
      el('path', { d: curve, class: 'line is-output' }),
      el('path', { d: `M${ends[0]}L${ends[1]}`, class: 'line is-slope' }),
      stair(cx, cy, qx, qy)),
    el('circle', { cx, cy, r, class: 'lens-rim' }),
    el('circle', { cx, cy, r: 5, class: 'mark mark-input' }),
    el('circle', { cx: qx, cy: qy, r: 4.5, class: 'mark mark-near' }));
  label(layers.lens, 'P', cx - 10, cy - 8, { role: 'input', anchor: 'middle' });
  label(layers.lens, 'Q', qx - 7, qy - 8, { role: 'input', anchor: 'middle' });
  label(layers.lens, 'h', cx + (qx - cx) / 2 + 3, cy + 17, { role: 'slope', anchor: 'middle' });
  label(layers.lens, { hi: 'P के पास का', en: 'close-up' }, cx + r + 6, top + 18).classList.add('axis-name');
  label(layers.lens, { hi: 'बड़ा चित्र', en: 'around P' }, cx + r + 6, top + 38).classList.add('axis-name');
}

// The lower graph: one dot for every second that P has visited, and later the whole line.
function drawStrip({ p, slope, dots }) {
  const { X, Y } = speed;
  layers.strip.append(el('path', { d: `M${X(p[0])} ${speed.box.top}V${Y(slope)}`, class: 'line is-input' }));
  if (tasks.isDone(2)) {
    layers.strip.append(el('path', { d: speed.curve((t) => derivative(trip, t)), class: 'line is-slope is-whole' }));
    const left = p[0] > 5; // never under the thin line
    label(layers.strip, { hi: 'चाल का ग्राफ़', en: 'speed graph' }, X(left ? 0.3 : 5.3), Y(7.2), { hand: true });
  }
  for (const [t, value] of dots) layers.strip.append(el('circle', { cx: X(t), cy: Y(value), r: 3.5, class: 'mark mark-slope' }));
  layers.strip.append(el('circle', { cx: X(p[0]), cy: Y(slope), r: 6, class: 'mark mark-now' }));
}

ride.onResize(draw);
speed.onResize(draw);
update();
