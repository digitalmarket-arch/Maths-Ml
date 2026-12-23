// Describing data.
export const sum = xs => xs.reduce((a, b) => a + b, 0);
export const mean = xs => sum(xs) / xs.length;
export function median(xs) { const s = xs.slice().sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
// divideBy: 'n' (the site's default: a whole group) or 'n-1' (a sample)
export function variance(xs, divideBy = 'n') { const m = mean(xs); return sum(xs.map(x => (x - m) ** 2)) / (divideBy === 'n-1' ? xs.length - 1 : xs.length); }
export const standardDeviation = (xs, divideBy = 'n') => Math.sqrt(variance(xs, divideBy));
export const standardize = xs => { const m = mean(xs), s = standardDeviation(xs); return xs.map(x => (x - m) / s); };
export function correlation(xs, ys) {
  const mx = mean(xs), my = mean(ys);
  const sxy = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  return sxy / Math.sqrt(sum(xs.map(x => (x - mx) ** 2)) * sum(ys.map(y => (y - my) ** 2)));
}
export function bestLine(xs, ys) {
  const mx = mean(xs), my = mean(ys);
  const w = sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / sum(xs.map(x => (x - mx) ** 2));
  return { w, b: my - w * mx };
}
export const meanSquaredError = (xs, ys, w, b) => mean(xs.map((x, i) => (w * x + b - ys[i]) ** 2));
export const normalDensity = (x, mu = 0, sigma = 1) => Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
// erf by a series that is exact to about 1e-15 for |x| < 6
export function erf(x) {
  const t = Math.abs(x); if (t > 6) return Math.sign(x);
  let term = t, total = t;
  for (let n = 1; n < 200; n++) { term *= -t * t / n; const add = term / (2 * n + 1); total += add; if (Math.abs(add) < 1e-17) break; }
  return Math.sign(x) * 2 / Math.sqrt(Math.PI) * total;
}
export const normalBelow = (x, mu = 0, sigma = 1) => 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
export const normalWithin = k => erf(k / Math.SQRT2);
