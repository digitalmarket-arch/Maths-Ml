import { asFloat16 } from './maths/bits.js';
import { mulberry32 } from './maths/random.js';
import { readFileSync, writeFileSync } from 'node:fs';
const g = mulberry32(99); const xs = [];
for (let i = 0; i < 20000; i++) { const e = Math.floor(g() * 46) - 28, m = 1 + g(); xs.push((g() < 0.5 ? -1 : 1) * m * 2 ** e); }
// exact ties and edges
for (let k = 0; k < 2000; k++) { const e = Math.floor(g() * 30) - 16; const q = 2 ** (e - 10); const n = 1024 + Math.floor(g() * 1023); xs.push((n + 0.5) * q); }
xs.push(65519.99, 65520, 65504, 65535, 2 ** -24, 2 ** -25, 1.5 * 2 ** -25, 2 ** -14, 0.5 * 2 ** -14, 6.103515625e-5);
const out = xs.map(x => asFloat16(x));
writeFileSync('f16-in.json', JSON.stringify(xs)); writeFileSync('f16-out.json', JSON.stringify(out.map(v => (Number.isFinite(v) ? v : (v > 0 ? 'inf' : '-inf')))));
console.log('written', xs.length);
