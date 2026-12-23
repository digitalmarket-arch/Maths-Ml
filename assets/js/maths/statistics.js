// Describing many numbers with a few. The site divides by n: the list in front of us is
// the whole group. Lesson 5.1 shows the other way (n − 1) once.

// All numbers added up.
export function sum(xs) {
  return xs.reduce((total, x) => total + x, 0);
}

// The total shared out equally.
export function mean(xs) {
  return sum(xs) / xs.length;
}

// The middle number when the list is in order; with two in the middle, their mean.
export function median(xs) {
  const ordered = [...xs].sort((a, b) => a - b);
  const middle = Math.floor(ordered.length / 2);
  return ordered.length % 2 === 1 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2;
}

// Average of the squared distances from the mean.
export function variance(xs, divideBy = 'n') {
  const m = mean(xs);
  const count = divideBy === 'n-1' ? xs.length - 1 : xs.length;
  return sum(xs.map((x) => (x - m) ** 2)) / count;
}

// Square root of the variance: the usual distance from the mean, in the unit of the data.
export function standardDeviation(xs, divideBy = 'n') {
  return Math.sqrt(variance(xs, divideBy));
}

// Every number as "how many spreads away from the mean".
export function standardize(xs) {
  const m = mean(xs), spread = standardDeviation(xs);
  return xs.map((x) => (x - m) / spread);
}

// How closely two lists rise and fall together, from −1 to 1.
export function correlation(xs, ys) {
  const zx = standardize(xs), zy = standardize(ys);
  return mean(zx.map((value, i) => value * zy[i]));
}

// The line with the smallest mean squared error.
export function bestLine(xs, ys) {
  const mx = mean(xs), my = mean(ys);
  const together = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const w = together / sum(xs.map((x) => (x - mx) ** 2));
  return { w, b: my - w * mx };
}

// Average squared gap between the line w·x + b and the points.
export function meanSquaredError(xs, ys, w, b) {
  return mean(xs.map((x, i) => (w * x + b - ys[i]) ** 2));
}

// Height of the bell curve at x.
export function normalDensity(x, mu = 0, sigma = 1) {
  const z = (x - mu) / sigma;
  return Math.exp((-z * z) / 2) / (sigma * Math.sqrt(2 * Math.PI));
}

// The error function, added up term by term until the terms no longer matter.
export function erf(x) {
  let term = x, total = x;
  for (let n = 1; Math.abs(term) > 1e-17 * Math.abs(total); n++) {
    term *= (2 * x * x) / (2 * n + 1);
    total += term;
  }
  return (2 / Math.sqrt(Math.PI)) * Math.exp(-x * x) * total;
}

// Share of the bell curve that lies below x.
export function normalBelow(x, mu = 0, sigma = 1) {
  return (1 + erf((x - mu) / (sigma * Math.SQRT2))) / 2;
}

// Share of the bell curve within k spreads of the mean.
export function normalWithin(k) {
  return erf(k / Math.SQRT2);
}
