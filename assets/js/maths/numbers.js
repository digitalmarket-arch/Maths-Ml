// Rounding, writing and reading numbers. Every number on the site is shown through this file.

const MINUS = '\u2212';   // the true minus sign −, not a hyphen

// Moves the decimal point of x by `places`, working on its written digits.
// So 2.675 moved by 2 is exactly 267.5, with no tail from the computer's own rounding.
function movePoint(x, places) {
  const [digits, power = '0'] = String(x).split('e');
  return Number(`${digits}e${Number(power) + places}`);
}

// Removes the tail that calculations leave behind: 6.100000000000001 becomes 6.1.
function withoutTail(x) {
  return Number.isInteger(x) ? x : Number(x.toPrecision(15));
}

// Rounds to so many decimals. A half goes away from zero: 2.5 becomes 3, and −2.5 becomes −3.
export function roundTo(x, places = 0) {
  if (!Number.isFinite(x)) return x;
  const size = movePoint(Math.round(movePoint(withoutTail(Math.abs(x)), places)), -places);
  return x < 0 && size !== 0 ? -size : size;
}

// Writes a number the Indian way with exactly `places` decimals: 12,34,567.5
export function formatNumber(x, places = 0) {
  const rounded = roundTo(x, places);
  const text = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  }).format(Math.abs(rounded));
  return rounded < 0 ? MINUS + text : text;
}

// Writes a number with at most `places` decimals and no zeros at the end: 6.10 becomes 6.1
export function formatShort(x, places = 2) {
  const text = formatNumber(x, places);
  return text.includes('.') ? text.replace(/\.?0+$/, '') : text;
}

// Writes a share as a percentage: 0.0917 becomes 9.2%
export function formatPercent(p, places = 1) {
  return `${formatNumber(p * 100, places)}%`;
}

// Keeps x between lo and hi.
export function clamp(x, lo, hi) {
  return Math.min(hi, Math.max(lo, x));
}

// Says whether two numbers are the same, apart from a tiny difference.
export function close(a, b, tol = 1e-9) {
  return Math.abs(a - b) <= tol;
}

// Reads a number that a person typed, in Hindi or English digits. Anything else gives NaN.
export function parseNumber(text) {
  const plain = String(text)
    .replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966))
    .replace(/[\s,]/g, '')
    .replace(/^₹/, '')
    .replace(MINUS, '-');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(plain) ? Number(plain) : NaN;
}

// Counts the decimals of a number: 0.67 has 2.
function decimalsOf(x) {
  const [, decimals = ''] = String(x).split('.');
  return decimals.length;
}

// Puts x on the nearest step: with step 0.1, 2.96 becomes exactly 3.
export function snapTo(x, step) {
  return roundTo(Math.round(x / step) * step, decimalsOf(step));
}

// Says whether a typed number is the right answer. Fewer decimals are fine if they are rounded
// correctly: for 0.665 both 0.67 and 0.7 are accepted, 0.66 is not. At least one decimal must stay:
// 31 is not 30.5, and 1 is not 0.75. Where a whole number is asked for, places is 0.
export function sameAnswer(typed, truth, places) {
  if (!Number.isFinite(typed)) return false;
  const kept = decimalsOf(typed);
  return roundTo(typed, places) === roundTo(truth, places)
    || (kept >= 1 && kept < places && typed === roundTo(truth, kept));
}
