// The small network of lessons 8.2 and 8.3: 2 inputs, 4 hidden neurons, 1 output, 17 numbers.
// The order of the random draws and of the sums is fixed: the tests know the results.
import { mulberry32 } from './random.js';
import { relu, sigmoid } from './functions.js';
import { asFloat16, asFloat32, quantizeList } from './bits.js';

// Two groups of points: colour 1 inside a circle, colour 0 outside a larger one.
export function bandData(seed, inside = 30, outside = 30, rIn = 0.45, rOut = 0.70) {
  const rng = mulberry32(seed);
  const points = [];
  let inner = 0, outer = 0;
  while (inner < inside || outer < outside) {
    const x = rng() * 2 - 1, y = rng() * 2 - 1;
    const distance = Math.sqrt(x * x + y * y);
    if (distance <= rIn && inner < inside) {
      points.push({ x: [x, y], colour: 1 });
      inner += 1;
    } else if (distance >= rOut && outer < outside) {
      points.push({ x: [x, y], colour: 0 });
      outer += 1;
    }
  }
  return points;
}

// A network with random weights from −1 to 1 and all biases 0.
export function makeNet(seed, hidden = 4) {
  const rng = mulberry32(seed);
  const draw = () => rng() * 2 - 1;
  const w1 = Array.from({ length: hidden }, () => [draw(), draw()]);
  const w2 = Array.from({ length: hidden }, draw);
  return { w1, b1: Array(hidden).fill(0), w2, b2: 0 };
}

// One point through the network. p is the probability of colour 1.
export function forward(net, x) {
  const z1 = net.w1.map((w, j) => w[0] * x[0] + w[1] * x[1] + net.b1[j]);
  const h = z1.map(relu);
  const z2 = h.reduce((total, value, j) => total + value * net.w2[j], 0) + net.b2;
  return { z1, h, z2, p: sigmoid(z2) };
}

// Average loss over all points, the share of right answers, and one slope for each number.
export function lossAndSlopes(net, data) {
  const slopes = {
    w1: net.w1.map(() => [0, 0]), b1: net.b1.map(() => 0), w2: net.w2.map(() => 0), b2: 0,
  };
  let loss = 0, right = 0;
  for (const { x, colour } of data) {
    const { z1, h, p } = forward(net, x);
    loss += -Math.log(Math.max(colour === 1 ? p : 1 - p, 1e-12));
    if ((p >= 0.5) === (colour === 1)) right += 1;
    addSlopes(slopes, net, x, z1, h, p - colour);
  }
  return { loss: loss / data.length, accuracy: right / data.length, slopes: shared(slopes, data.length) };
}

// Adds what one point says about every number, going back from the output.
function addSlopes(slopes, net, x, z1, h, dz2) {
  slopes.b2 += dz2;
  net.w2.forEach((w, j) => {
    slopes.w2[j] += dz2 * h[j];
    const dz1 = z1[j] > 0 ? dz2 * w : 0;
    slopes.w1[j][0] += dz1 * x[0];
    slopes.w1[j][1] += dz1 * x[1];
    slopes.b1[j] += dz1;
  });
}

// Divides every slope by the number of points.
function shared(slopes, count) {
  return unflatten(flatten(slopes).map((value) => value / count), slopes.w2.length);
}

// A new network after one small step against all slopes.
export function trainStep(net, data, rate) {
  const slopes = flatten(lossAndSlopes(net, data).slopes);
  return unflatten(flatten(net).map((value, i) => value - rate * slopes[i]), net.w2.length);
}

// All numbers of the network in one list: w1 row by row, b1, w2, b2.
export function flatten(net) {
  return [...net.w1.flat(), ...net.b1, ...net.w2, net.b2];
}

// The network made from such a list.
export function unflatten(list, hidden = 4) {
  return {
    w1: Array.from({ length: hidden }, (_, j) => [list[2 * j], list[2 * j + 1]]),
    b1: list.slice(2 * hidden, 3 * hidden),
    w2: list.slice(3 * hidden, 4 * hidden),
    b2: list[4 * hidden],
  };
}

// The same network with its numbers kept in fewer bits. `grouping` 'one' uses one scale for all
// numbers, 'layer' one scale for each of the two layers.
export function shrink(net, bits, grouping = 'one') {
  const all = flatten(net), hidden = net.w2.length;
  const firstLayer = 3 * hidden;
  const groups = grouping === 'layer' ? [all.slice(0, firstLayer), all.slice(firstLayer)] : [all];
  return unflatten(groups.flatMap((group) => inFewerBits(group, bits)), hidden);
}

// One group of numbers in 32 bits, 16 bits, or on a few steps.
function inFewerBits(group, bits) {
  if (bits === 32) return group.map(asFloat32);
  if (bits === 16) return group.map(asFloat16);
  return quantizeList(group, bits).values;
}
