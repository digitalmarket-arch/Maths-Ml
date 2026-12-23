// Scores to chances, surprise and loss.
export function softmax(scores, temperature = 1) {
  const scaled = scores.map(s => s / temperature), top = Math.max(...scaled);
  const e = scaled.map(s => Math.exp(s - top)), total = e.reduce((a, b) => a + b, 0);
  return e.map(x => x / total);
}
export const surpriseBits = p => -Math.log2(p);
export const entropyBits = probs => probs.reduce((s, p) => (p > 0 ? s - p * Math.log2(p) : s), 0);
export const logLoss = pOfTruth => -Math.log(pOfTruth);
export const squaredError = (guess, truth) => (guess - truth) ** 2;
export const questionsNeeded = choices => Math.ceil(Math.log2(choices));
