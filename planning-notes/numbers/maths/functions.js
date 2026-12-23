// The few functions that models use.
export const square = x => x * x;
export const relu = x => (x > 0 ? x : 0);
export const sigmoid = x => 1 / (1 + Math.exp(-x));
export function line(w, b) { return x => w * x + b; }
export function slopeBetween(p, q) { return (q[1] - p[1]) / (q[0] - p[0]); }
export function lineThrough(p, q) { const w = slopeBetween(p, q); return { w, b: p[1] - w * p[0] }; }
export function compound(principal, ratePerYear, timesPerYear, years = 1) {
  return principal * Math.pow(1 + ratePerYear / timesPerYear, timesPerYear * years);
}
export function log2(x) { return Math.log2(x); }
export function doublingsToReach(target, start = 1) { return Math.log2(target / start); }
export function sumOver(from, to, term) { let s = 0; for (let i = from; i <= to; i++) s += term(i); return s; }
