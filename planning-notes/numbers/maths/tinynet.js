// A tiny network: inputs -> hidden (bend) -> one output between 0 and 1. Pure functions, seeded.
import { mulberry32 } from './random.js';
import { levels } from './bits.js';
const sig = z => 1 / (1 + Math.exp(-z));
export const BENDS = {
  relu: { f: z => (z > 0 ? z : 0), slope: (z) => (z > 0 ? 1 : 0) },
  tanh: { f: z => Math.tanh(z), slope: (z) => 1 - Math.tanh(z) ** 2 },
};
// Points in the square -1..1, colour 1 inside the circle of the given radius, else 0.
export function circleData(seed, count, radius = 0.6) {
  const rng = mulberry32(seed), pts = [];
  for (let i = 0; i < count; i++) { const x = rng() * 2 - 1, y = rng() * 2 - 1; pts.push({ x: [x, y], colour: x * x + y * y < radius * radius ? 1 : 0 }); }
  return pts;
}
export function makeNet(seed, hidden = 4, spread = 1) {
  const rng = mulberry32(seed), u = () => (rng() * 2 - 1) * spread;
  return { w1: Array.from({ length: hidden }, () => [u(), u()]), b1: Array.from({ length: hidden }, () => 0), w2: Array.from({ length: hidden }, u), b2: 0 };
}
export function forward(net, x, bend = 'relu') {
  const z1 = net.w1.map((w, j) => w[0] * x[0] + w[1] * x[1] + net.b1[j]);
  const h = z1.map(BENDS[bend].f);
  const z2 = h.reduce((s, v, j) => s + v * net.w2[j], net.b2);
  return { z1, h, z2, p: sig(z2) };
}
export function lossAndSlopes(net, data, bend = 'relu') {
  const H = net.w1.length, g = { w1: net.w1.map(() => [0, 0]), b1: net.b1.map(() => 0), w2: net.w2.map(() => 0), b2: 0 };
  let loss = 0, right = 0;
  for (const d of data) {
    const f = forward(net, d.x, bend), pTrue = d.colour ? f.p : 1 - f.p;
    loss += -Math.log(Math.max(pTrue, 1e-12)); if ((f.p >= 0.5 ? 1 : 0) === d.colour) right++;
    const dz2 = f.p - d.colour;                       // slope of the loss at the last sum
    g.b2 += dz2;
    for (let j = 0; j < H; j++) {
      g.w2[j] += dz2 * f.h[j];
      const dz1 = dz2 * net.w2[j] * BENDS[bend].slope(f.z1[j]);
      g.w1[j][0] += dz1 * d.x[0]; g.w1[j][1] += dz1 * d.x[1]; g.b1[j] += dz1;
    }
  }
  const n = data.length;
  g.w1 = g.w1.map(r => r.map(v => v / n)); g.b1 = g.b1.map(v => v / n); g.w2 = g.w2.map(v => v / n); g.b2 /= n;
  return { loss: loss / n, accuracy: right / n, slopes: g };
}
export function trainStep(net, data, rate, bend = 'relu') {
  const { slopes: g } = lossAndSlopes(net, data, bend);
  return { w1: net.w1.map((r, j) => r.map((v, k) => v - rate * g.w1[j][k])), b1: net.b1.map((v, j) => v - rate * g.b1[j]),
    w2: net.w2.map((v, j) => v - rate * g.w2[j]), b2: net.b2 - rate * g.b2 };
}
export const flatten = net => [...net.w1.flat(), ...net.b1, ...net.w2, net.b2];
export function unflatten(list, hidden = 4) {
  let i = 0; const take = n => list.slice(i, i += n);
  const w1 = Array.from({ length: hidden }, () => take(2)); return { w1, b1: take(hidden), w2: take(hidden), b2: take(1)[0] };
}
function snap(values, bits) { const L = levels(bits), m = Math.max(...values.map(Math.abs)) || 1, s = m / L; return values.map(v => Math.max(-L, Math.min(L, Math.round(v / s))) * s); }
// grouping: 'one' = one scale for all 17 numbers; 'layer' = one scale for layer 1 (12 numbers) and one for layer 2 (5 numbers)
export function shrink(net, bits, grouping = 'one') {
  const flat = flatten(net), H = net.w1.length;
  if (grouping === 'one') return unflatten(snap(flat, bits), H);
  const first = [...net.w1.flat(), ...net.b1], second = [...net.w2, net.b2];
  return unflatten([...snap(first, bits), ...snap(second, bits)], H);
}
