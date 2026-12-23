// Lesson 2.1: every number of the page. Nothing is drawn here: lab.js draws, index.html holds the text.
import { derivative, secantSlope } from '../../assets/js/maths/calculus.js';
import { slopeBetween, square } from '../../assets/js/maths/functions.js';
import { formatShort, roundTo } from '../../assets/js/maths/numbers.js';

// The numbers the lesson is given. Everything else is computed from them.
export const GIVEN = {
  instant: 3, // the question asks for the speed at this second
  gaps: [1, 0.5, 0.1, 0.01, 0.001], // the choices for h
  settled: 0.01, // with a gap this small the slope hardly changes any more
  speedsUpFor: 4, brakesFor: 2, // the trip, in seconds
  braking: 5, standing: 7, // the seconds that task 2 and the check ask about
  quizTime: 2,
  remind: [[1, 2], [3, 8]], // two points of a straight line, for the reminder card
  ballRule: 5, ballExact: 4.9, // a ball falls about 5t² metres
};

// The trip of the auto-rickshaw: how many metres it has gone after t seconds (invented numbers).
export function trip(t) {
  if (t <= 4) return t * t; // it gets faster
  if (t <= 6) return 16 + 8 * (t - 4) - 2 * (t - 4) ** 2; // it brakes
  return 24; // it stands still
}

// The ball of the practice question: how many metres it has fallen after t seconds.
export function ball(t) {
  return GIVEN.ballRule * t * t;
}

/* ---------- the experiment ---------- */

// t: where P is; h: how far ahead Q is; marks: the times whose slope stays visible in the strip
export const START = { t: 1, h: 1, marks: [] };

// Everything the picture shows.
export function derive({ t, h, marks }) {
  const p = [t, trip(t)];
  const q = [t + h, trip(t + h)];
  return {
    p,
    q,
    run: h,
    rise: q[1] - p[1],
    slope: secantSlope(trip, t, h),
    dots: marks.map((m) => [m, secantSlope(trip, m, GIVEN.settled)]),
  };
}

// Every tenth of a second between two times, both included: 2, 2.1, 2.2 …
function tenths(a, b) {
  const from = Math.min(a, b);
  const count = Math.round(Math.abs(b - a) * 10) + 1;
  return Array.from({ length: count }, (_, i) => roundTo(from + i / 10, 1));
}

// The state after a move of the reader. While h is very small, every time that P passes leaves a mark.
export function visit(state, patch) {
  const next = { ...state, ...patch };
  if (next.h > GIVEN.settled) return next;
  const from = state.h > GIVEN.settled ? next.t : state.t;
  return { ...next, marks: [...new Set([...next.marks, ...tenths(from, next.t)])] };
}

export const TASKS = [
  { id: 'settle', done: ({ t, h }) => t === GIVEN.instant && h <= GIVEN.settled },
  {
    id: 'brake',
    done: ({ t, h }, d, memo) => memo.predicted !== undefined && t === GIVEN.braking && h <= GIVEN.settled,
    say: (state, d, memo) => memo.predicted, // each prediction has its own answer
  },
  { id: 'stand', done: ({ t }, d) => t >= 6 && Math.abs(d.slope) < 1e-9 },
];

// For each task, moves that finish it. «दिखाइए» plays them, and the test checks them.
export const WITNESS = [
  [{ t: 3, h: 1 }, { t: 3, h: 0.1 }, { t: 3, h: 0.01 }],
  [{ remember: { predicted: '4' } }, { t: 5, h: 0.01 }],
  [{ t: 6.5, h: 0.01 }],
];

// The steps of «क्या हुआ»: the state they set, the parts of the picture they light, and the line they draw.
export const STEPS = [
  { state: { t: 3, h: 1 }, light: ['curve', 'secant', 'points', 'handles'], line: 'secant' },
  { state: { t: 3, h: 0.01 }, light: ['stair', 'lens'] },
  { state: { t: 3, h: 0.01 }, light: ['curve', 'tangent', 'points', 'handles'], line: 'tangent' },
  { state: { t: 6.5, h: 0.01, marks: tenths(0, 7) }, light: ['strip'] },
  { state: { t: 3, h: 0.01 }, line: 'tangent' },
];

/* ---------- numbers as text ---------- */

// The live numbers above the picture.
export function readings(state) {
  const { run, rise, slope } = derive(state);
  return { t: formatShort(state.t, 1), h: formatShort(run, 3), rise: formatShort(rise, 6), slope: formatShort(slope, 3) };
}

// The live numbers of the last formula.
export function formulaValues(state) {
  const { p, q, run, slope } = derive(state);
  return { sq: formatShort(q[1], 6), sp: formatShort(p[1], 6), h: formatShort(run, 3), slope: formatShort(slope, 3) };
}

// Every number in the text of the page.
export function N() {
  const { instant: t, braking, standing, quizTime, remind: [a, b] } = GIVEN;
  const [h1, h05, h01, h001] = GIVEN.gaps;
  const numbers = {
    // the reminder card
    ax: a[0], ay: a[1], bx: b[0], by: b[1], on: b[0] - a[0], up: b[1] - a[1], rem: slopeBetween(a, b),
    // times and gaps
    t2: quizTime, t21: quizTime + h01, t3: t, t31: t + h01, t301: t + h001, t4: GIVEN.speedsUpFor, t5: braking, t7: standing,
    h1, h05, h01, h001, brakesFor: GIVEN.brakesFor,
    // distances
    s3: trip(t), s31: trip(t + h01), s301: trip(t + h001), s6: trip(6.5),
    d01: trip(t + h01) - trip(t), d001: trip(t + h001) - trip(t),
    // slopes
    a1: secantSlope(trip, t, h1), a05: secantSlope(trip, t, h05), a01: secantSlope(trip, t, h01), a001: secantSlope(trip, t, h001),
    b5: secantSlope(trip, braking, h001),
    d3: derivative(trip, t), d4: derivative(trip, GIVEN.speedsUpFor), d5: derivative(trip, braking), d7: derivative(trip, standing),
    avg: trip(t) / t, kmh: derivative(trip, t) * 3.6,
    // the check
    q1: secantSlope(square, quizTime, h01), q1s: square(quizTime + h01), q1p: square(quizTime),
    q1d: square(quizTime + h01) - square(quizTime), q1lim: derivative(square, quizTime),
    // the ball
    ball: GIVEN.ballRule, ballExact: GIVEN.ballExact,
    zero: 0,
  };
  const texts = Object.fromEntries(Object.entries(numbers).map(([key, value]) => [key, formatShort(value, 4)]));
  return { ...texts, avg7: formatShort(trip(standing) / standing, 2), ...formulaValues({ t, h: h001, marks: [] }) };
}

/* ---------- the practice question ---------- */

export const PRACTICE = {
  // Question number `seed`: a ball falls for T seconds.
  // T = 2 is never asked: there the distance and the speed are both 20, and a mix-up would go unnoticed.
  make(seed) {
    const T = [3, 1, 4][(seed - 1) % 3];
    const T1 = roundTo(T + 0.1, 1);
    const given = {
      T, T1,
      ps: ball(T), ps1: ball(T1), pd: ball(T1) - ball(T), // distances and their difference
      pa: secantSlope(ball, T, 0.1), pa2: secantSlope(ball, T, 0.01), pdv: derivative(ball, T), // slopes
      pavg: ball(T) / T, pno5: secantSlope(square, T, 0.1), // two results of a mix-up
    };
    const { ps, ps1, pd, pa, pdv, pavg, pno5 } = given;
    return {
      given,
      parts: {
        a: {
          answer: pa, places: 2,
          mistakes: [{ value: pd, reply: 'gap' }, { value: ps1, reply: 'distance' }, { value: pdv, reply: 'limit' }, { value: pno5, reply: 'no-five' }],
        },
        b: {
          answer: pdv, places: 2,
          options: [...new Set([pavg, pdv, pa, ps])], // after 1 second pavg and ps are the same number
          mistakes: [{ value: pavg, reply: 'average' }, { value: pa, reply: 'gap-slope' }, { value: ps, reply: 'distance' }],
        },
      },
    };
  },
};
