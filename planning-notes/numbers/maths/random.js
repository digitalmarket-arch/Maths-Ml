// Seeded random numbers, so that every "chance" experiment can be tested.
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
export function randomInt(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
export function randomNormal(rng) { // Box-Muller, mean 0, sd 1
  let u = 0; while (u === 0) u = rng();
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
export function sampleIndex(rng, probs) {
  const r = rng(); let acc = 0;
  for (let i = 0; i < probs.length; i++) { acc += probs[i]; if (r < acc) return i; }
  return probs.length - 1;
}
export function coinTosses(rng, n, pHeads = 0.5) { let h = 0; for (let i = 0; i < n; i++) if (rng() < pHeads) h++; return h; }
