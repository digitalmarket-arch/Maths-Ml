// Scores, probabilities and how surprised we are by them.

// Turns scores into probabilities: a power of e for each score, divided by the total.
// The largest score is taken away first, so that big scores do not overflow.
export function softmax(scores, temperature = 1) {
  const largest = Math.max(...scores);
  const powers = scores.map((score) => Math.exp((score - largest) / temperature));
  const total = powers.reduce((sum, power) => sum + power, 0);
  return powers.map((power) => power / total);
}

// Surprise in bits: a coin toss is 1 bit, a one-in-eight event is 3 bits.
export function surpriseBits(p) {
  return -Math.log2(p);
}

// Average surprise of a distribution. A result that never happens adds nothing.
export function entropyBits(probs) {
  return probs.reduce((total, p) => (p === 0 ? total : total + p * surpriseBits(p)), 0);
}

// Loss when the right answer was given the probability p: 0 for p = 1, very large near 0.
export function logLoss(pOfTruth) {
  return -Math.log(pOfTruth);
}

// Squared gap between a guess and the truth.
export function squaredError(guess, truth) {
  return (guess - truth) ** 2;
}

// Yes/no questions needed to find one thing among so many: each answer halves what is left.
export function questionsNeeded(choices) {
  let questions = 0;
  for (let reach = 1; reach < choices; reach *= 2) questions += 1;
  return questions;
}
