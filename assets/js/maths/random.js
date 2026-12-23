// Chance that can be repeated. The same seed always gives the same row of numbers,
// so a picture that uses chance looks the same each time, and a test can check it.

// Makes a source of numbers from 0 up to 1. (A well-known small recipe called mulberry32.)
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A whole number from lo to hi, both included.
export function randomInt(rng, lo, hi) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

// A number from the bell curve with mean 0 and spread 1. (The Box-Muller recipe.)
export function randomNormal(rng) {
  let u = 0;
  while (u === 0) u = rng();
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

// Picks a place in the list; a place with a larger probability is picked more often.
export function sampleIndex(rng, probs) {
  const r = rng();
  let total = 0;
  for (let i = 0; i < probs.length; i++) {
    total += probs[i];
    if (r < total) return i;
  }
  return probs.length - 1;
}

// Tosses a coin n times and returns the number of heads.
export function coinTosses(rng, n, pHeads = 0.5) {
  let heads = 0;
  for (let i = 0; i < n; i++) {
    if (rng() < pHeads) heads += 1;
  }
  return heads;
}
