// The 28 checks from the brief's "Correct numbers" table, run through the reference library.
import test from 'node:test';
import assert from 'node:assert/strict';
import { roundTo as r } from './maths/numbers.js';
import { slopeBetween, square } from './maths/functions.js';
import { secantSlope, derivative, gradient, descentPath, riemannSum } from './maths/calculus.js';
import { dot, cosine, matMul, eigen2, lowRankCount } from './maths/linalg.js';
import { bayes, expectedValue } from './maths/probability.js';
import { mean, standardDeviation, bestLine, correlation, normalWithin } from './maths/statistics.js';
import { softmax, entropyBits, logLoss } from './maths/information.js';
import { asFloat32, asFloat16, quantizeOne, bytesForWeights, largestModel, kvCacheBytes, GB } from './maths/bits.js';
import { neuronStep, layerParameters, countParameters, attentionWeights } from './maths/network.js';

const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} is not ${b}`);

test('slope through (1,2) and (3,8) is 3', () => near(slopeBetween([1, 2], [3, 8]), 3));
test('x^2 from 3 to 3+h', () => { near(secantSlope(square, 3, 1), 7); near(secantSlope(square, 3, 0.1), 6.1); near(secantSlope(square, 3, 0.01), 6.01); near(derivative(square, 3), 6, 1e-6); });
test('(3x+1)^2 at 1 is 24', () => near(derivative(x => (3 * x + 1) ** 2, 1), 24, 1e-6));
test('gradient of x^2+3y^2 at (1,2)', () => { const g = gradient(([x, y]) => x * x + 3 * y * y, [1, 2]); near(g[0], 2, 1e-6); near(g[1], 12, 1e-6); });
test('descent on x^2 from 4', () => {
  const p = descentPath(([x]) => [2 * x], [4], 0.1, 10).map(v => v[0]);
  near(p[1], 3.2); near(p[2], 2.56); assert.equal(r(p[10], 4), 0.4295);
  const q = descentPath(([x]) => [2 * x], [4], 1.0, 4).map(v => v[0]); assert.deepEqual(q, [4, -4, 4, -4, 4]);
  const g = descentPath(([x]) => [2 * x], [4], 1.1, 3).map(v => r(v[0], 4)); assert.deepEqual(g, [4, -4.8, 5.76, -6.912]);
});
test('one neuron', () => {
  const s = neuronStep({ x: 2, w: 0.5, b: 1, target: 3, rate: 0.05 });
  near(s.z, 2); near(s.loss, 1); near(s.slopeW, -4); near(s.slopeB, -2); near(s.newW, 0.7); near(s.newB, 1.1); near(s.newLoss, 0.25);
});
test('area under 2x from 0 to 3 is 9', () => near(riemannSum(x => 2 * x, 0, 3, 1000, 'mid'), 9));
test('bill', () => assert.equal(dot([2, 1, 3], [50, 120, 40]), 340));
test('cosine', () => near(cosine([3, 4], [4, 3]), 0.96));
test('matrix product', () => {
  assert.deepEqual(matMul([[1, 2], [3, 4]], [[5, 6], [7, 8]]), [[19, 22], [43, 50]]);
  assert.deepEqual(matMul([[5, 6], [7, 8]], [[1, 2], [3, 4]]), [[23, 34], [31, 46]]);
});
test('layer 3 inputs 4 neurons', () => assert.equal(layerParameters(3, 4), 16));
test('eigen [[2,1],[1,2]]', () => {
  const e = eigen2([[2, 1], [1, 2]]);
  near(e[0].value, 3); near(e[1].value, 1);
  near(e[0].vector[0], e[0].vector[1]); near(e[1].vector[0], -e[1].vector[1]);
});
test('low rank count', () => assert.equal(lowRankCount(100, 100, 5), 1005));
test('bayes 9.2%', () => assert.equal(r(bayes(0.01, 0.9, 0.09) * 100, 1), 9.2));
test('die', () => near(expectedValue([1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6)), 3.5));
test('sd', () => { const d = [2, 4, 4, 4, 5, 5, 7, 9]; near(mean(d), 5); near(standardDeviation(d), 2); assert.equal(r(standardDeviation(d, 'n-1'), 2), 2.14); });
test('normal within', () => { assert.equal(r(normalWithin(1) * 100, 2), 68.27); assert.equal(r(normalWithin(2) * 100, 2), 95.45); assert.equal(r(normalWithin(3) * 100, 2), 99.73); });
test('best line', () => { const xs = [1, 2, 3, 4, 5], ys = [2, 4, 5, 4, 5]; const l = bestLine(xs, ys); near(l.w, 0.6); near(l.b, 2.2); assert.equal(r(correlation(xs, ys), 3), 0.775); });
test('softmax', () => {
  assert.deepEqual(softmax([2, 1, 0], 1).map(v => r(v, 3)), [0.665, 0.245, 0.09]);
  assert.deepEqual(softmax([2, 1, 0], 0.5).map(v => r(v, 3)), [0.867, 0.117, 0.016]);
  assert.deepEqual(softmax([2, 1, 0], 2).map(v => r(v, 3)), [0.506, 0.307, 0.186]);
});
test('entropy', () => { near(entropyBits([0.5, 0.5]), 1); assert.equal(r(entropyBits([0.9, 0.1]), 3), 0.469); near(entropyBits(Array(16).fill(1 / 16)), 4); });
test('log loss', () => assert.deepEqual([0.9, 0.25, 0.01].map(p => r(logLoss(p), 3)), [0.105, 1.386, 4.605]));
test('floats', () => { assert.equal(asFloat32(0.1), 0.10000000149011612); assert.equal(asFloat16(0.1), 0.0999755859375); });
test('0.30 in 8 and 4 bits', () => { assert.equal(r(quantizeOne(0.3, 8).value, 4), 0.2992); assert.equal(r(quantizeOne(0.3, 4).value, 4), 0.2857); });
test('7 billion', () => assert.deepEqual([32, 16, 8, 4].map(b => bytesForWeights(7e9, b) / GB), [28, 14, 7, 3.5]));
test('2 GB at 4 bits', () => assert.equal(largestModel(2 * GB, 4), 4e9));
test('kv cache', () => assert.equal(kvCacheBytes({ layers: 32, heads: 32, headSize: 128, tokens: 4096, bytesEach: 2 }), 2147483648));
test('attention', () => assert.deepEqual(attentionWeights([1, 0], [[1, 0], [0, 1], [1, 1]]).weights.map(v => r(v, 3)), [0.401, 0.198, 0.401]));
test('2-4-1 network', () => { assert.equal(countParameters([2, 4, 1]), 17); assert.equal(bytesForWeights(17, 32), 68); });
