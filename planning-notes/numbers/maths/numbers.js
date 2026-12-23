// Rounding and number formatting. Pure functions.
export function roundTo(x, places = 0) {
  if (!Number.isFinite(x)) return x;
  const r = Number(Math.round(Number(x + 'e' + places)) + 'e-' + places);
  return Object.is(r, -0) ? 0 : r;
}
// Indian digit grouping: 1234567.5 -> "12,34,567.5"
export function formatNumber(x, places = 0) {
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: places, maximumFractionDigits: places }).format(roundTo(x, places));
}
// Up to `places` decimals, trailing zeros removed: 6.10 -> "6.1"
export function formatShort(x, places = 2) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: places }).format(roundTo(x, places));
}
export function formatPercent(p, places = 1) { return formatShort(p * 100, places) + '%'; }
export function clamp(x, lo, hi) { return Math.min(hi, Math.max(lo, x)); }
export function close(a, b, tol = 1e-9) { return Math.abs(a - b) <= tol; }
