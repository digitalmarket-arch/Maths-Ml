// The home page: every number of the small machine. Nothing is drawn here: lab.js draws, index.html holds the text.
import { LESSONS, hoursOf } from '../assets/data/lessons.js';
import { bytesForWeights } from '../assets/js/maths/bits.js';
import { HOME, HOME_RAW, lineError, lineSlopes, lineStep } from '../assets/js/maths/learn.js';
import { clamp, close, formatShort, snapTo } from '../assets/js/maths/numbers.js';
import { bestLine, mean } from '../assets/js/maths/statistics.js';

// The numbers the page is given. Everything else is computed from them.
export const GIVEN = {
  rate: 0.1, // one step goes a tenth of the slope
  w: { from: -2, to: 6, step: 0.5 }, // how the two handles move
  b: { from: 0, to: 24, step: 1 },
  goodByHand: 1.5, goodByMachine: 1.05, // the errors at which tasks 1 and 3 are noticed
  few: 3, // the presses of task 2
  weekHours: 4, // hours for learning in one week
  schoolFacts: 7, schoolMinutes: 10, // the page «आरंभ से पहले»
  circles: 3, // the ticks of a lesson
};

// The line with the smallest error of all.
export const BEST = bestLine(HOME.map(([x]) => x), HOME.map(([, y]) => y));

/* ---------- the machine ---------- */

// w, b: the line y = w·x + b; trail: its error at the start and after every step of the machine;
// presses: how many of these steps the reader asked for with «एक कदम सुधारिए»
function lineAt(w, b) {
  return { w, b, presses: 0, trail: [lineError(HOME, w, b)] };
}

export const START = lineAt(0, 0);

// The state after the reader has moved a handle: the number lands on a step, and a new trail begins.
export function moved(state, patch) {
  const next = { ...state };
  for (const [name, value] of Object.entries(patch)) {
    const { from, to, step } = GIVEN[name];
    next[name] = clamp(snapTo(value, step), from, to);
  }
  return lineAt(next.w, next.b);
}

// The state after one step: the reader pressed «एक कदम सुधारिए», or the machine runs by itself.
export function pressed({ w, b, presses, trail }, { byItself = false } = {}) {
  const next = lineStep(HOME, w, b, GIVEN.rate);
  return { ...next, presses: presses + (byItself ? 0 : 1), trail: [...trail, lineError(HOME, next.w, next.b)] };
}

// Everything else that the page shows.
export function derive({ w, b, trail }) {
  return {
    error: trail.at(-1),
    steps: trail.length - 1,
    slopes: lineSlopes(HOME, w, b),
    next: lineStep(HOME, w, b, GIVEN.rate), // where the next step will put the line
  };
}

// True when the line is so near the best one that the numbers on the page no longer change.
export function settled({ w, b }) {
  return close(w, BEST.w, 0.005) && close(b, BEST.b, 0.005);
}

// Tasks 2 and 3 count only when the line was not good before: on the best line the error cannot fall.
export const TASKS = [
  { id: 'by-hand', done: (state, { steps, error }) => steps === 0 && error <= GIVEN.goodByHand },
  { id: 'steps', done: ({ trail, presses }) => trail[0] > GIVEN.goodByMachine && presses >= GIVEN.few },
  { id: 'run', done: ({ trail }, { error }) => trail[0] > GIVEN.goodByMachine && error <= GIVEN.goodByMachine },
];

// The seven doors: the parts of the picture that each row lights. 'numbers' are the live numbers above it.
export const LIGHTS = {
  line: ['line'],
  slope: ['arrows', 'handles'],
  inputs: ['inputs'],
  scatter: ['line', 'dots'],
  error: ['bars'],
  saved: ['handles', 'numbers'],
  machine: ['inputs', 'bars', 'line', 'arrows', 'handles', 'dots', 'numbers'],
};

/* ---------- numbers as text ---------- */

// An error as text. The live number and the trail both use it.
export function errorText(error) {
  return formatShort(error, 3);
}

// The live numbers.
export function readings(state) {
  const { error, slopes } = derive(state);
  return {
    w: formatShort(state.w), b: formatShort(state.b), error: errorText(error),
    slopeW: formatShort(slopes.w), slopeB: formatShort(slopes.b),
  };
}

// Every number in the text of the page.
export function N() {
  const spend = HOME_RAW.map(([rupees]) => rupees); // in thousand rupees
  const inRupees = bestLine(spend, HOME_RAW.map(([, leads]) => leads));
  const main = LESSONS.filter((lesson) => lesson.road === 'main');
  const weeks = hoursOf(main) / GIVEN.weekHours;
  const saved = Object.keys(BEST).length; // w and b
  const numbers = {
    days: HOME.length, averageSpend: 1000 * mean(spend), thousand: 1000, few: GIVEN.few, rate: GIVEN.rate,
    bestError: lineError(HOME, BEST.w, BEST.b), bestW: BEST.w, bestB: BEST.b, zero: 0,
    rupeeW: inRupees.w, rupeeB: inRupees.b,
    saved, bytes: bytesForWeights(saved, 32),
    lessons: LESSONS.length, mainLessons: main.length, sideLessons: LESSONS.length - main.length, circles: GIVEN.circles,
    mainHours: Math.round(hoursOf(main)), allHours: Math.round(hoursOf(LESSONS)),
    weekHours: GIVEN.weekHours, weeksFrom: Math.floor(weeks), weeksTo: Math.ceil(weeks),
    schoolFacts: GIVEN.schoolFacts, schoolMinutes: GIVEN.schoolMinutes,
  };
  return Object.fromEntries(Object.entries(numbers).map(([key, value]) => [key, formatShort(value)]));
}
