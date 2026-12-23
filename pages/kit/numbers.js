// The numbers of the sample page: a line y = w·x + b, one point, and the gap between them.
import { line } from '../../assets/js/maths/functions.js';
import { formatShort } from '../../assets/js/maths/numbers.js';

export const GIVEN = {
  weights: [0.5, 1, 2], // the slopes to choose from
  target: 5, // task 1 asks for this x
  classA: [1, 8], classB: [2, 8], // one mark of each class
  chips: [1, 2, 4], // the predictions of task 2
};

export const START = { x: 2, w: 1, b: 1, dot: [4, 7] };

// Everything the picture shows.
export function derive({ x, w, b, dot }) {
  const f = line(w, b);
  return { f, y: f(x), gap: Math.abs(f(dot[0]) - dot[1]) };
}

export const TASKS = [
  { done: ({ x }) => x === GIVEN.target },
  { done: ({ w }, d, memo) => memo.predicted !== undefined && w === 2, say: (state, d, memo) => memo.predicted },
  { done: (state, d) => d.gap === 0 },
];

export const WITNESS = [
  [{ x: 4 }, { x: 5 }],
  [{ remember: { predicted: '2' } }, { w: 2 }],
  [{ w: 1 }, { dot: [4, 6] }, { b: 2 }],
];

// The states of the step player.
export const STEPS = [
  { state: { x: 2, w: 1, b: 1 }, light: ['line', 'handles'] },
  { state: { x: 4, w: 1, b: 1 }, light: ['slope', 'line'], ask: { answer: 5, places: 1 } },
  { state: { x: 4, w: 2, b: 0 }, light: ['error', 'line'] },
];

// The live numbers above the picture.
export function readings(state) {
  const d = derive(state);
  return { x: formatShort(state.x), y: formatShort(d.y), slope: formatShort(state.w), gap: formatShort(d.gap) };
}

// Every number in the text of the page.
export function N() {
  const texts = { target: GIVEN.target, one: 1, two: 2, four: 4, zero: 0, five: 5, w: START.w, x: START.x, b: START.b };
  texts.y = derive(START).y;
  return Object.fromEntries(Object.entries(texts).map(([key, value]) => [key, formatShort(value)]));
}

export const PRACTICE = {
  // Question number `seed`: the line y = w·x + 1 at x = 3.
  make(seed) {
    const w = 1 + (seed % 3);
    const y = line(w, 1)(3);
    return {
      given: { w, x: 3, b: 1, product: w * 3, y },
      parts: {
        a: { answer: y, places: 1, mistakes: [{ value: w * 3, reply: 'no-b' }] },
        b: { answer: w, options: [1, w, y], mistakes: [] },
      },
    };
  },
};
