// How a computer stores numbers, and what it costs.
export function toBits(n, width = 8) { return Array.from({ length: width }, (_, i) => (n >> (width - 1 - i)) & 1); }
export const fromBits = bits => bits.reduce((n, b) => n * 2 + b, 0);
export const valuesWithBits = n => 2 ** n;
export const asFloat32 = x => Math.fround(x);
// Nearest 16-bit float (half precision), ties to even.
export function asFloat16(x) {
  if (Number.isNaN(x) || !Number.isFinite(x) || x === 0) return x;
  const a = Math.abs(x);
  let e = Math.floor(Math.log2(a));
  if (2 ** e > a) e--; if (2 ** (e + 1) <= a) e++;
  if (e < -14) e = -14;
  const quantum = 2 ** (e - 10), q = a / quantum, f = Math.floor(q), rest = q - f;
  const r = rest > 0.5 ? f + 1 : rest < 0.5 ? f : (f % 2 === 0 ? f : f + 1);
  const v = r * quantum;
  return Math.sign(x) * (v >= 65520 ? Infinity : v);
}
export const levels = bits => 2 ** (bits - 1) - 1;            // 8 bits -> 127, 4 bits -> 7, 2 bits -> 1
export function quantizeOne(x, bits, maxAbs = 1) {
  const L = levels(bits), step = maxAbs / L;
  const code = Math.max(-L, Math.min(L, Math.round(x / step)));
  return { code, value: code * step, step };
}
// One scale for the whole list.
export function quantizeList(values, bits) {
  const maxAbs = Math.max(...values.map(Math.abs)) || 1;
  const out = values.map(v => quantizeOne(v, bits, maxAbs).value);
  const error = values.reduce((s, v, i) => s + (v - out[i]) ** 2, 0) / values.length;
  return { values: out, maxAbs, step: maxAbs / levels(bits), meanSquaredError: error, distinct: new Set(out).size };
}
// Small groups, each with its own scale.
export function quantizeInGroups(values, bits, groupSize) {
  const out = [], scales = [];
  for (let i = 0; i < values.length; i += groupSize) {
    const part = quantizeList(values.slice(i, i + groupSize), bits);
    out.push(...part.values); scales.push(part.maxAbs);
  }
  const error = values.reduce((s, v, i) => s + (v - out[i]) ** 2, 0) / values.length;
  return { values: out, scales, meanSquaredError: error };
}
export const GB = 1e9;
export const bytesForWeights = (parameters, bitsEach) => parameters * bitsEach / 8;
export const largestModel = (bytes, bitsEach) => Math.floor(bytes * 8 / bitsEach);
export function kvCacheBytes({ layers, heads, headSize, tokens, bytesEach }) { return 2 * layers * heads * headSize * tokens * bytesEach; }
