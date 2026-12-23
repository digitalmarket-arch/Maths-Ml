import { dot } from './linalg.js';
import { softmax } from './information.js';
import { relu } from './functions.js';
// One neuron without a bend: z = w x + b, loss = (z - target)^2
export function neuronStep({ x, w, b, target, rate }) {
  const z = w * x + b, loss = (z - target) ** 2;
  const dLoss_dz = 2 * (z - target), slopeW = dLoss_dz * x, slopeB = dLoss_dz;
  const newW = w - rate * slopeW, newB = b - rate * slopeB;
  const newZ = newW * x + newB;
  return { z, loss, slopeW, slopeB, newW, newB, newZ, newLoss: (newZ - target) ** 2 };
}
// Two machines in a row, one number wide: h = relu(w1 x + b1), y = w2 h + b2, loss = (y - target)^2
export function chainForward({ x, w1, b1, w2, b2, target }) {
  const z1 = w1 * x + b1, h = relu(z1), y = w2 * h + b2, loss = (y - target) ** 2;
  return { z1, h, y, loss };
}
export function chainBackward(p) {
  const f = chainForward(p);
  const dY = 2 * (f.y - p.target);
  const dW2 = dY * f.h, dB2 = dY, dH = dY * p.w2;
  const dZ1 = f.z1 > 0 ? dH : 0;
  const dW1 = dZ1 * p.x, dB1 = dZ1;
  return { ...f, dY, dW2, dB2, dH, dZ1, dW1, dB1 };
}
export const layerParameters = (inputs, neurons) => inputs * neurons + neurons;
export function countParameters(sizes) { let n = 0; for (let i = 1; i < sizes.length; i++) n += layerParameters(sizes[i - 1], sizes[i]); return n; }
// Attention weights for one query: softmax(query . key / sqrt(size))
export function attentionWeights(query, keys) {
  const scores = keys.map(k => dot(query, k) / Math.sqrt(query.length));
  return { scores, weights: softmax(scores) };
}
export function attend(query, keys, values) {
  const { scores, weights } = attentionWeights(query, keys);
  const mixed = values[0].map((_, j) => values.reduce((s, v, i) => s + weights[i] * v[j], 0));
  return { scores, weights, mixed };
}
