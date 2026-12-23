// How a computer keeps numbers, and how much memory they take.

// A whole number as a row of switches (0 or 1), the highest place first.
export function toBits(n, width = 8) {
  return Array.from({ length: width }, (_, i) => Math.floor(n / 2 ** (width - 1 - i)) % 2);
}

// The number that a row of switches stands for.
export function fromBits(bits) {
  return bits.reduce((total, bit) => total * 2 + bit, 0);
}

// How many different values n bits can hold.
export function valuesWithBits(n) {
  return 2 ** n;
}

// The nearest number that a 32-bit float can hold.
export function asFloat32(x) {
  return Math.fround(x);
}

// Rounds to a whole number; a half goes to the even neighbour.
function roundHalfEven(x) {
  const below = Math.floor(x), rest = x - below;
  if (rest !== 0.5) return Math.round(x);
  return below % 2 === 0 ? below : below + 1;
}

// The nearest number that a 16-bit float can hold.
export function asFloat16(x) {
  if (x === 0 || !Number.isFinite(x)) return x;
  const size = Math.abs(x);
  let e = Math.floor(Math.log2(size));
  if (2 ** e > size) e -= 1;                 // log2 may be off by a hair near a power of 2
  if (2 ** (e + 1) <= size) e += 1;
  const spacing = 2 ** (Math.max(e, -14) - 10);
  const stored = roundHalfEven(size / spacing) * spacing;
  return Math.sign(x) * (stored >= 65520 ? Infinity : stored);
}

// Steps on each side of zero: 127 with 8 bits, 7 with 4 bits.
export function levels(bits) {
  return 2 ** (bits - 1) - 1;
}

// Rounds to a whole number; a half goes away from zero, so +x and −x land on mirror steps.
export function roundHalfAway(x) {
  return Math.sign(x) * Math.floor(Math.abs(x) + 0.5);
}

// Puts one number on the nearest step. `code` is the step's number, `value` what is read back.
export function quantizeOne(x, bits, maxAbs = 1) {
  const most = levels(bits);
  const step = maxAbs / most;
  const code = Math.min(most, Math.max(-most, roundHalfAway(x / step)));
  return { code, value: code * step, step };
}

// Largest size in a list; 1 when the list holds only zeros, so that nothing is divided by 0.
function largestSize(values) {
  return Math.max(...values.map(Math.abs)) || 1;
}

// Average of the squared differences between two lists.
function averageSquaredGap(before, after) {
  return before.reduce((total, x, i) => total + (x - after[i]) ** 2, 0) / before.length;
}

// Puts a whole list on steps, with one scale for all of it.
export function quantizeList(values, bits) {
  const maxAbs = largestSize(values);
  const stored = values.map((x) => quantizeOne(x, bits, maxAbs));
  const after = stored.map((one) => one.value);
  return {
    values: after,
    maxAbs,
    step: maxAbs / levels(bits),
    meanSquaredError: averageSquaredGap(values, after),
    distinct: new Set(stored.map((one) => one.code)).size,
  };
}

// Puts a list on steps, group by group. Each group of neighbours has its own scale,
// the largest size in that group.
export function quantizeInGroups(values, bits, groupSize) {
  const after = [], scales = [];
  for (let start = 0; start < values.length; start += groupSize) {
    const group = quantizeList(values.slice(start, start + groupSize), bits);
    after.push(...group.values);
    scales.push(group.maxAbs);
  }
  return { values: after, scales, meanSquaredError: averageSquaredGap(values, after) };
}

// The site's GB: 1 followed by nine zeros. Some tools show GiB, which is 2³⁰ bytes.
export const GB = 1e9;

// Bytes needed to keep a model's numbers. 8 bits make 1 byte.
export function bytesForWeights(parameters, bitsEach) {
  return (parameters * bitsEach) / 8;
}

// The largest number of parameters that fits into so many bytes.
export function largestModel(bytes, bitsEach) {
  return Math.floor((bytes * 8) / bitsEach);
}

// Bits for one weight when each group of weights also stores its scale.
export function bitsPerWeight(groupSize, bitsEach, scaleBits = 16) {
  return (groupSize * bitsEach + scaleBits) / groupSize;
}

// Bytes a model keeps for each token of the conversation: one key and one value in every layer.
export function kvBytesPerToken({ layers, kvHeads, headSize, bytesEach = 2 }) {
  return 2 * layers * kvHeads * headSize * bytesEach;
}

// The same for a whole conversation.
export function kvCacheBytes({ tokens, ...model }) {
  return kvBytesPerToken(model) * tokens;
}
