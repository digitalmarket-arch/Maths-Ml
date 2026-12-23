// Neurons, counted and worked out by hand.
import { relu } from './functions.js';
import { dot } from './linalg.js';
import { softmax } from './information.js';

// One training step of one neuron: forward, loss, slopes, small step, and the result again.
export function neuronStep({ x, w, b, target, rate }) {
  const z = w * x + b;
  const slopeB = 2 * (z - target);
  const slopeW = slopeB * x;
  const newW = w - rate * slopeW, newB = b - rate * slopeB;
  const newZ = newW * x + newB;
  return {
    z, loss: (z - target) ** 2, slopeW, slopeB, newW, newB, newZ, newLoss: (newZ - target) ** 2,
  };
}

// Two neurons in a row, from the input to the loss.
export function chainForward({ x, w1, b1, w2, b2, target }) {
  const z1 = w1 * x + b1;
  const h = relu(z1);
  const y = w2 * h + b2;
  return { z1, h, y, loss: (y - target) ** 2 };
}

// The same two neurons, and then the slope of the loss carried back, link by link.
export function chainBackward(p) {
  const forward = chainForward(p);
  const dY = 2 * (forward.y - p.target);
  const dH = dY * p.w2;
  const dZ1 = forward.z1 > 0 ? dH : 0;
  return {
    ...forward, dY, dW2: dY * forward.h, dB2: dY, dH, dZ1, dW1: dZ1 * p.x, dB1: dZ1,
  };
}

// Numbers in one layer: a weight for every input of every neuron, and one bias each.
export function layerParameters(inputs, neurons) {
  return inputs * neurons + neurons;
}

// Numbers in a whole network, given as its layer sizes, for example [2, 4, 1].
export function countParameters(sizes) {
  let total = 0;
  for (let i = 1; i < sizes.length; i++) total += layerParameters(sizes[i - 1], sizes[i]);
  return total;
}

// How much one word looks at each of the others.
export function attentionWeights(query, keys) {
  const scores = keys.map((key) => dot(query, key) / Math.sqrt(query.length));
  return { scores, weights: softmax(scores) };
}

// The same, and what the word takes from their values.
export function attend(query, keys, values) {
  const { scores, weights } = attentionWeights(query, keys);
  const mixed = values[0].map((_, i) => dot(weights, values.map((value) => value[i])));
  return { scores, weights, mixed };
}
