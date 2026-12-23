import { mean, standardDeviation } from './statistics.js';
// The home page machine: a line y = w x + b learning from points.
export const lineError = (points, w, b) => mean(points.map(([x, y]) => (w * x + b - y) ** 2));
export function lineSlopes(points, w, b) {
  return { w: mean(points.map(([x, y]) => 2 * (w * x + b - y) * x)), b: mean(points.map(([x, y]) => 2 * (w * x + b - y))) };
}
// Plain gradient descent on w and b.
export function lineStepPlain(points, w, b, rate) { const s = lineSlopes(points, w, b); return { w: w - rate * s.w, b: b - rate * s.b }; }
// Gradient descent after bringing x to a common scale (mean 0, spread 1). Answers are given back in the original units.
export function lineStepScaled(points, w, b, rate) {
  const xs = points.map(p => p[0]), m = mean(xs), s = standardDeviation(xs);
  let a = w * s, c = b + w * m;                         // the same line, written for u = (x - m) / s
  const errors = points.map(([x, y]) => a * (x - m) / s + c - y);
  const slopeA = mean(errors.map((e, i) => 2 * e * (xs[i] - m) / s)), slopeC = mean(errors.map(e => 2 * e));
  a -= rate * slopeA; c -= rate * slopeC;
  return { w: a / s, b: c - a * m / s, slopeA, slopeC };
}
