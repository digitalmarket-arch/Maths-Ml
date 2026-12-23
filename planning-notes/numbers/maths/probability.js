// Chance, counted.
export function bayes(prior, hitRate, falseAlarmRate) {
  const truePos = prior * hitRate, falsePos = (1 - prior) * falseAlarmRate;
  return truePos / (truePos + falsePos);
}
// The same by counting whole dots. Returns the four groups and the answer.
export function bayesCounts(total, prior, hitRate, falseAlarmRate) {
  const ill = Math.round(total * prior), healthy = total - ill;
  const illPositive = Math.round(ill * hitRate), healthyPositive = Math.round(healthy * falseAlarmRate);
  return { ill, healthy, illPositive, illNegative: ill - illPositive, healthyPositive, healthyNegative: healthy - healthyPositive,
    positives: illPositive + healthyPositive, answer: illPositive / (illPositive + healthyPositive) };
}
export const normalize = weights => { const s = weights.reduce((a, b) => a + b, 0); return weights.map(w => w / s); };
export const expectedValue = (values, probs) => values.reduce((s, v, i) => s + v * probs[i], 0);
export function binomial(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
export const binomialProbability = (n, k, p) => binomial(n, k) * p ** k * (1 - p) ** (n - k);
