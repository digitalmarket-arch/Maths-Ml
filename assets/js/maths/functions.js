// Simple functions that many lessons use: a number goes in, a number comes out.

// x times x.
export function square(x) {
  return x * x;
}

// Keeps a positive number as it is and turns every other number into 0.
export function relu(x) {
  return x > 0 ? x : 0;
}

// Brings any number between 0 and 1.
export function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

// Makes the function "multiply by w, then add b".
export function line(w, b) {
  return (x) => w * x + b;
}

// Slope between two points [x, y]: how far up for each step to the right.
export function slopeBetween(p, q) {
  return (q[1] - p[1]) / (q[0] - p[0]);
}

// The line that passes through two points.
export function lineThrough(p, q) {
  const w = slopeBetween(p, q);
  return { w, b: p[1] - w * p[0] };
}

// Money after some years when interest is added several times a year. Rate 1 means 100%.
export function compound(principal, ratePerYear, timesPerYear, years = 1) {
  return principal * (1 + ratePerYear / timesPerYear) ** (timesPerYear * years);
}

// Which power of 2 gives x.
export function log2(x) {
  return Math.log2(x);
}

// How many doublings take `start` up to `target`.
export function doublingsToReach(target, start = 1) {
  return Math.log2(target / start);
}

// Adds term(i) for i = from, from + 1, … up to `to`.
export function sumOver(from, to, term) {
  let total = 0;
  for (let i = from; i <= to; i++) total += term(i);
  return total;
}
