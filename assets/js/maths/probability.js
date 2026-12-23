// How likely things are, as numbers from 0 to 1.

// After a positive report: how likely is it that the person is really ill?
export function bayes(prior, hitRate, falseAlarmRate) {
  const illAndPositive = prior * hitRate;
  const healthyAndPositive = (1 - prior) * falseAlarmRate;
  return illAndPositive / (illAndPositive + healthyAndPositive);
}

// The same question answered by counting whole people.
export function bayesCounts(total, prior, hitRate, falseAlarmRate) {
  const ill = Math.round(total * prior);
  const healthy = total - ill;
  const illPositive = Math.round(ill * hitRate);
  const healthyPositive = Math.round(healthy * falseAlarmRate);
  const positives = illPositive + healthyPositive;
  return {
    ill,
    healthy,
    illPositive,
    illNegative: ill - illPositive,
    healthyPositive,
    healthyNegative: healthy - healthyPositive,
    positives,
    answer: illPositive / positives,
  };
}

// Divides every number by the total, so that the parts add up to 1.
export function normalize(weights) {
  const total = weights.reduce((sum, value) => sum + value, 0);
  return weights.map((value) => value / total);
}

// Average result over very many tries: each value times its probability, all added up.
export function expectedValue(values, probs) {
  return values.reduce((total, value, i) => total + value * probs[i], 0);
}

// In how many ways k things can be chosen from n.
export function binomial(n, k) {
  if (k < 0 || k > n) return 0;
  const steps = Math.min(k, n - k);
  let ways = 1;
  for (let i = 1; i <= steps; i++) ways = (ways * (n - steps + i)) / i;
  return ways;
}

// Probability of exactly k heads in n tosses. Good for n up to 1,000.
export function binomialProbability(n, k, p) {
  return binomial(n, k) * p ** k * (1 - p) ** (n - k);
}
