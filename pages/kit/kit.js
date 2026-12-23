// The sample page: every shared piece once, joined to one small experiment.
import { clamp, formatShort } from '../../assets/js/maths/numbers.js';
import { makeChips } from '../../assets/js/ui/chips.js';
import { makeHandle } from '../../assets/js/ui/drag.js';
import { initFormulas, setValues } from '../../assets/js/ui/formula.js';
import { initGuess } from '../../assets/js/ui/guess.js';
import { makeButton, makeStatus } from '../../assets/js/ui/html.js';
import { drawModelMap } from '../../assets/js/ui/modelmap.js';
import { initPage } from '../../assets/js/ui/page.js';
import { initPractice } from '../../assets/js/ui/practice.js';
import { initQuiz } from '../../assets/js/ui/quiz.js';
import { initReadouts } from '../../assets/js/ui/readout.js';
import { makeSlider } from '../../assets/js/ui/slider.js';
import { makeStage } from '../../assets/js/ui/stage.js';
import { makeStepper } from '../../assets/js/ui/stepper.js';
import { el, errorBar, freeLabel, hideCovered, label, marker, stair } from '../../assets/js/ui/svg.js';
import { initTasks } from '../../assets/js/ui/tasks.js';
import { initVideos } from '../../assets/js/ui/video.js';
import { WORDS } from '../../assets/js/ui/words.js';
import { GIVEN, N, PRACTICE, START, STEPS, TASKS, WITNESS, derive, readings } from './numbers.js';

/* ---------- the pieces around the experiment ---------- */

drawModelMap(document.querySelector('[data-lit]'), { lit: 'slopes' });
initVideos();
initPage({ numbers: N() });
initFormulas();
initGuess(document.getElementById('prashna'));
initPractice(document.getElementById('haath-se'), { make: PRACTICE.make });
initQuiz(document.getElementById('jaanch'));

document.getElementById('statuses').append(
  makeStatus('right', WORDS.right), makeStatus('not-yet', WORDS.notYet), makeStatus('hint', WORDS.hint));

for (const role of ['input', 'param', 'output', 'slope', 'data', 'class-a', 'class-b']) {
  document.getElementById('marks').append(el('svg', { width: 32, height: 32, viewBox: '-16 -16 32 32', 'aria-hidden': 'true' }, marker(role)));
}

/* ---------- the experiment ---------- */

let state = START;
let ghost = null; // the line before the last change

const st = makeStage(document.querySelector('.stage svg'), {
  x: [0, 8], y: [0, 12], grid: { x: 1, y: 2 }, names: { x: { hi: 'इनपुट x', en: 'input x' }, y: { hi: 'आउटपुट y', en: 'output y' } },
});
const layers = {
  line: st.layer('line', { clip: true }), slope: st.layer('slope'), error: st.layer('error'), marks: st.layer('marks'), notes: st.layer('notes'),
};
const show = initReadouts(document.querySelector('.readouts > div'));

const remember = () => { ghost = state; };
const handles = [
  makeHandle(st, {
    role: 'input', label: { hi: 'बिंदु x', en: 'point x' }, at: () => [state.x, 0], move: (x) => set({ x }),
    limits: { x: [0, 8] }, snap: { x: 0.5 }, keys: { step: 0.5, big: 2 }, say: () => `x = ${formatShort(state.x)}`,
  }),
  makeHandle(st, {
    role: 'param', label: { hi: 'संख्या b', en: 'number b' }, at: () => [0, state.b], move: (x, b) => set({ b }), onStart: remember,
    limits: { y: [0, 10] }, snap: { y: 0.5 }, keys: { step: 0.5, big: 2 }, say: () => `b = ${formatShort(state.b)}`,
  }),
  makeHandle(st, {
    role: 'data', label: { hi: 'काला बिंदु', en: 'black dot' }, at: () => state.dot, move: (x, y) => set({ dot: [x, y] }),
    limits: { x: [0, 8], y: [0, 12] }, snap: { x: 1, y: 1 }, keys: { step: 1, big: 3 },
    say: () => `x = ${state.dot[0]}, y = ${state.dot[1]}`,
  }),
];
const chips = makeChips(document.getElementById('weights'), {
  label: { hi: 'ढाल w', en: 'slope w' }, value: START.w, onPick: (w) => { remember(); set({ w }); },
  options: GIVEN.weights.map((w, i) => ({ value: w, text: i ? formatShort(w) : `w = ${formatShort(w)}` })),
});
const slider = makeSlider(document.getElementById('slider'), {
  label: 'x', min: 0, max: 8, step: 0.5, value: START.x, format: (x) => formatShort(x), onInput: (x) => set({ x }),
});
document.querySelector('.readouts').append(makeButton('button', WORDS.reset, () => { ghost = null; st.light(null); set(START); }, 'again'));

const tasks = initTasks(document.querySelector('.tasks'), { tasks: TASKS, witness: WITNESS, apply: set });
makeStepper(document.querySelector('.stepper'), {
  steps: STEPS,
  onStep(step) {
    tasks.quietly(() => set(step.state));
    st.light(step.light);
  },
});

// Every change of the experiment goes through here.
function set(patch) {
  state = { ...state, ...patch };
  update();
}

function update() {
  const d = derive(state);
  draw(d);
  for (const handle of handles) handle.update();
  chips.set(state.w);
  slider.set(state.x);
  show(readings(state));
  setValues({ x: formatShort(state.x), y: formatShort(d.y), w: formatShort(state.w), b: formatShort(state.b) });
  tasks.check(state, d);
}

function draw(d) {
  for (const layer of Object.values(layers)) layer.replaceChildren();
  if (ghost) layers.line.append(el('path', { d: st.curve(derive(ghost).f), class: 'line is-output ghost' }));
  layers.line.append(el('path', { d: st.curve(d.f), class: 'line is-output' }));

  const { x, dot } = state;
  const end = clamp(d.f(dot[0]), 0, 12); // the error bar may leave the picture, its name may not
  layers.slope.append(stair(st.X(x), st.Y(d.y), st.X(x + 1), st.Y(d.f(x + 1))));
  layers.error.append(errorBar(st.X(dot[0]), st.Y(dot[1]), st.Y(d.f(dot[0]))));
  layers.marks.append(
    el('path', { d: `M${st.X(x)} ${st.Y(0)}V${st.Y(d.y)}`, class: 'line is-input' }), marker('output', st.X(x), st.Y(d.y)),
    marker('class-a', st.X(GIVEN.classA[0]), st.Y(GIVEN.classA[1])), marker('class-b', st.X(GIVEN.classB[0]), st.Y(GIVEN.classB[1])));

  // The fixed names come first. Each moving name then takes the first place where it covers no other word.
  const underStair = st.Y(d.y) - st.Y(d.f(x + 0.5)) + 20;
  label(layers.marks, { hi: 'क', en: 'a' }, st.X(GIVEN.classA[0]) + 10, st.Y(GIVEN.classA[1]) + 6);
  label(layers.marks, { hi: 'ख', en: 'b' }, st.X(GIVEN.classB[0]) + 10, st.Y(GIVEN.classB[1]) + 6);
  freeLabel(layers.marks, 'b', [st.X(0), st.Y(state.b)], [[16, 5], [16, 22], [16, -14]], { role: 'param' });
  freeLabel(layers.marks, 'x', [st.X(x), st.Y(0)], [[12, -10], [-12, -10], [12, -32], [-12, -32]], { role: 'input' });
  freeLabel(layers.marks, 'y', [st.X(x), st.Y(d.y)], [[-12, -10], [14, 22], [-12, 22]], { role: 'output' });
  const bySlope = [[8, 5], [-4, underStair], [st.X(x) - st.X(x + 1) - 12, underStair]];
  freeLabel(layers.slope, { hi: 'ढाल', en: 'slope' }, [st.X(x + 1), st.Y(d.f(x + 0.5))], bySlope, { role: 'slope' });
  const byError = [[-8, 5], [8, 5], [-8, 24], [8, 24]];
  freeLabel(layers.error, { hi: 'त्रुटि', en: 'error' }, [st.X(dot[0]), st.Y((dot[1] + end) / 2)], byError, { role: 'error' });
  const note = label(layers.notes, { hi: 'हाथ से लिखी', en: 'written by hand' }, st.X(5), st.Y(1.6), { hand: true });
  hideCovered([note]);
}

st.onResize(() => draw(derive(state)));
update();
