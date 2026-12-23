// Vectors are arrays [x, y, ...]. Matrices are arrays of rows [[a, b], [c, d]].
export const add = (u, v) => u.map((x, i) => x + v[i]);
export const subtract = (u, v) => u.map((x, i) => x - v[i]);
export const scale = (u, k) => u.map(x => x * k);
export const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const norm = u => Math.sqrt(dot(u, u));
export const cosine = (u, v) => dot(u, v) / (norm(u) * norm(v));
export const angleDegrees = (u, v) => Math.acos(Math.min(1, Math.max(-1, cosine(u, v)))) * 180 / Math.PI;
export const matVec = (A, v) => A.map(row => dot(row, v));
export const transpose = A => A[0].map((_, j) => A.map(row => row[j]));
export function matMul(A, B) {
  if (A[0].length !== B.length) throw new Error('shapes do not fit');
  const Bt = transpose(B);
  return A.map(row => Bt.map(col => dot(row, col)));
}
export const shape = A => [A.length, A[0].length];
export const shapesFit = (A, B) => A[0].length === B.length;
export const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0];
// Eigenvalues and unit eigenvectors of a 2 x 2 matrix with real eigenvalues, larger value first.
export function eigen2(A) {
  const [[a, b], [c, d]] = A;
  const tr = a + d, det = a * d - b * c, disc = tr * tr / 4 - det;
  if (disc < 0) return null; // the matrix only turns; no fixed direction
  const r = Math.sqrt(disc);
  return [tr / 2 + r, tr / 2 - r].map(value => {
    let v = Math.abs(b) > 1e-12 ? [b, value - a] : Math.abs(c) > 1e-12 ? [value - d, c] : (Math.abs(value - a) < 1e-12 ? [1, 0] : [0, 1]);
    const n = norm(v); v = v.map(x => x / n);
    if (v[0] < 0 || (v[0] === 0 && v[1] < 0)) v = v.map(x => -x);
    return { value, vector: v };
  });
}
// Top-k singular triples by power iteration with deflation. Returns [{s, u, v}], largest first.
export function svdTop(A, k, iterations = 200) {
  const m = A.length, n = A[0].length;
  let R = A.map(r => r.slice());
  const out = [];
  for (let c = 0; c < k; c++) {
    let v = Array.from({ length: n }, (_, j) => 1 + ((j * 7 + c * 3) % 5) / 10); // fixed start, no randomness
    let s = 0, u = new Array(m).fill(0);
    for (let it = 0; it < iterations; it++) {
      u = matVec(R, v); const nu = norm(u); if (nu < 1e-14) { s = 0; break; } u = u.map(x => x / nu);
      v = matVec(transpose(R), u); s = norm(v); if (s < 1e-14) break; v = v.map(x => x / s);
    }
    out.push({ s, u, v });
    R = R.map((row, i) => row.map((x, j) => x - s * u[i] * v[j]));
  }
  return out;
}
export function lowRank(A, k, iterations = 200) {
  const parts = svdTop(A, k, iterations);
  return A.map((row, i) => row.map((_, j) => parts.reduce((sum, p) => sum + p.s * p.u[i] * p.v[j], 0)));
}
export const lowRankCount = (rows, cols, k) => k * (rows + cols + 1);
export function meanSquaredDifference(A, B) {
  let s = 0, n = 0; A.forEach((row, i) => row.forEach((x, j) => { s += (x - B[i][j]) ** 2; n++; })); return s / n;
}
