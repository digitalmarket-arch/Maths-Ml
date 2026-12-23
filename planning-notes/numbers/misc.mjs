import { neuronStep, chainForward, chainBackward } from './maths/network.js';
import { mulberry32, coinTosses, randomNormal } from './maths/random.js';
import { roundTo as r } from './maths/numbers.js';
import { quantizeList, quantizeInGroups, asFloat16, asFloat32 } from './maths/bits.js';
import { bayes, bayesCounts, binomialProbability } from './maths/probability.js';
import { mean, standardDeviation } from './maths/statistics.js';
// 2.6 second step of the neuron
let s1 = neuronStep({ x: 2, w: 0.5, b: 1, target: 3, rate: 0.05 });
let s2 = neuronStep({ x: 2, w: s1.newW, b: s1.newB, target: 3, rate: 0.05 });
console.log('neuron step 2:', JSON.stringify(Object.fromEntries(Object.entries(s2).map(([k, v]) => [k, r(v, 6)]))));
// 2.6 chain
const c = chainBackward({ x: 1, w1: 2, b1: 1, w2: 0.5, b2: 0, target: 2 });
console.log('chain:', JSON.stringify(c));
// 4.1 coin tosses for seeds 1..6
for (let seed = 1; seed <= 6; seed++) { const g = mulberry32(seed); const a = coinTosses(g, 10), b = coinTosses(g, 100), c2 = coinTosses(g, 10000); console.log(`coin seed ${seed}: 10->${a} 100->${b} 10000->${c2} (${r(c2 / 100, 2)}%)`); }
console.log('first numbers of mulberry32(1):', Array.from({ length: 3 }, ((g) => () => g())(mulberry32(1))).map(v => r(v, 10)));
// 4.2 dots
console.log('bayes exact', r(bayes(0.01, 0.9, 0.09) * 100, 2), 'dots', JSON.stringify(bayesCounts(1000, 0.01, 0.9, 0.09)));
console.log('spam practice', r(bayes(0.2, 0.5, 0.05) * 100, 1));
// 5.4 A/B: 1000 views each, 50 vs 62 clicks; 1000 imaginary campaigns with both at the pooled rate
function ab(seed, views, clicksA, clicksB, runs = 1000) {
  const g = mulberry32(seed), p = (clicksA + clicksB) / (2 * views), gap = Math.abs(clicksB - clicksA); let asBig = 0, bWins = 0;
  for (let k = 0; k < runs; k++) { const a = coinTosses(g, views, p), b = coinTosses(g, views, p); if (Math.abs(b - a) >= gap) asBig++; if (b - a >= gap) bWins++; }
  return { asBig, bWins };
}
for (const seed of [1, 2, 3]) console.log(`A/B seed ${seed}: 50 vs 62 of 1000 ->`, ab(seed, 1000, 50, 62), ' | 500 vs 620 of 10000 ->', ab(seed, 10000, 500, 620, 1000), '| 50 vs 75 ->', ab(seed, 1000, 50, 75));
// coin: P(>=8 heads in 10)
let t8 = 0, t9 = 0; for (let k = 8; k <= 10; k++) t8 += binomialProbability(10, k, 0.5); for (let k = 9; k <= 10; k++) t9 += binomialProbability(10, k, 0.5);
console.log('P(>=8 of 10)', r(t8 * 100, 2), 'P(>=9 of 10)', r(t9 * 100, 2));
// 7.2: 200 weights, sd 0.3, seed 1; outlier 3.0
const g = mulberry32(1); const w = Array.from({ length: 200 }, () => 0.3 * randomNormal(g));
console.log('weights: mean', r(mean(w), 4), 'sd', r(standardDeviation(w), 4), 'maxAbs', r(Math.max(...w.map(Math.abs)), 4));
for (const bits of [8, 6, 4, 3, 2]) { const q = quantizeList(w, bits); const wo = w.slice(); wo[0] = 3.0; const qo = quantizeList(wo, bits), qg = quantizeInGroups(wo, bits, 20);
  console.log(`bits ${bits}: step ${r(q.step, 5)} mse ${q.meanSquaredError.toExponential(3)} distinct ${q.distinct} | with outlier: step ${r(qo.step, 5)} mse ${qo.meanSquaredError.toExponential(3)} distinct ${qo.distinct} | groups of 20: mse ${qg.meanSquaredError.toExponential(3)}`); }
console.log('0.1+0.2 =', 0.1 + 0.2, '| f16(0.3)', asFloat16(0.3), 'f32(0.3)', asFloat32(0.3), 'f16(0.375)', asFloat16(0.375), 'f16(1000.5)', asFloat16(1000.5), 'f16(2049)', asFloat16(2049), 'f16(65519)', asFloat16(65519), 'f16(1e-8)', asFloat16(1e-8));
