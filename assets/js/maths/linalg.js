// Vectors and matrices. A vector is a list of numbers; a matrix is a list of rows.

// Adds two lists, place by place.
export function add(u, v) {
  return u.map((value, i) => value + v[i]);
}

// Takes the second list away from the first, place by place.
export function subtract(u, v) {
  return u.map((value, i) => value - v[i]);
}

// Makes a list k times as big.
export function scale(u, k) {
  return u.map((value) => value * k);
}

// Multiplies pair by pair, then adds everything up.
export function dot(u, v) {
  return u.reduce((total, value, i) => total + value * v[i], 0);
}

// Length of an arrow.
export function norm(u) {
  return Math.sqrt(dot(u, u));
}

// How much two arrows point the same way: 1 the same, 0 at a right angle, −1 opposite.
export function cosine(u, v) {
  return dot(u, v) / (norm(u) * norm(v));
}

// Angle between two arrows, in degrees. Both are first made one unit long: their difference and
// their sum then show half the angle. (Going through the cosine loses digits near 0° and 180°.)
export function angleDegrees(u, v) {
  const a = scale(u, 1 / norm(u)), b = scale(v, 1 / norm(v));
  const half = Math.atan2(norm(subtract(a, b)), norm(add(a, b)));
  return (2 * half * 180) / Math.PI;
}

// Matrix times vector: one dot product for each row.
export function matVec(A, v) {
  return A.map((row) => dot(row, v));
}

// Turns rows into columns.
export function transpose(A) {
  return A[0].map((_, column) => A.map((row) => row[column]));
}

// Matrix times matrix: each row of A meets each column of B.
export function matMul(A, B) {
  const columns = transpose(B);
  return A.map((row) => columns.map((column) => dot(row, column)));
}

// [rows, columns] of a matrix.
export function shape(A) {
  return [A.length, A[0].length];
}

// Says whether A × B exists: A needs as many columns as B has rows.
export function shapesFit(A, B) {
  return shape(A)[1] === shape(B)[0];
}

// How many times a 2 × 2 matrix stretches an area.
export function det2(A) {
  return A[0][0] * A[1][1] - A[0][1] * A[1][0];
}

// Makes an arrow one unit long, with a positive first entry (or second, if the first is 0).
function tidyUnit(v) {
  const unit = scale(v, 1 / norm(v)).map((value) => (Math.abs(value) < 1e-12 ? 0 : value));
  const first = unit[0] === 0 ? unit[1] : unit[0];
  return first < 0 ? unit.map((value) => (value === 0 ? 0 : -value)) : unit;
}

// An arrow that a 2 × 2 matrix only stretches, by exactly `value`.
function arrowFor(A, value, spare) {
  const [[a, b], [c, d]] = A;
  if (Math.abs(b) > 1e-12) return tidyUnit([b, value - a]);
  if (Math.abs(c) > 1e-12) return tidyUnit([value - d, c]);
  if (a === d) return spare;
  return value === a ? [1, 0] : [0, 1];
}

// The arrows whose direction a 2 × 2 matrix keeps, the most stretched one first.
// Gives null when the matrix turns every arrow.
export function eigen2(A) {
  const half = (A[0][0] + A[1][1]) / 2;
  const inside = half * half - det2(A);
  if (inside < 0) return null;
  const root = Math.sqrt(inside);
  return [
    { value: half + root, vector: arrowFor(A, half + root, [1, 0]) },
    { value: half - root, vector: arrowFor(A, half - root, [0, 1]) },
  ];
}

// The k strongest simple pieces of a table. Each piece is one column u times one row v,
// made s times as strong. Repeating "times R, times R turned" pulls v towards the strongest row.
export function svdTop(A, k, iterations = 200) {
  let rest = A.map((row) => [...row]);
  const pieces = [];
  for (let c = 0; c < k; c++) {
    let v = A[0].map((_, j) => 1 + ((7 * j + 3 * c) % 5) / 10);
    let u = A.map(() => 0);
    let s = 0;
    const turned = transpose(rest);
    for (let i = 0; i < iterations; i++) {
      u = unitOrZero(matVec(rest, v));
      v = matVec(turned, u);
      s = norm(v);
      v = unitOrZero(v);
    }
    pieces.push({ s, u, v });
    rest = rest.map((row, i) => row.map((value, j) => value - s * u[i] * v[j]));
  }
  return pieces;
}

// Makes a list one unit long; a list of zeros stays as it is.
function unitOrZero(u) {
  const length = norm(u);
  return length === 0 ? u : scale(u, 1 / length);
}

// The table rebuilt from its k strongest pieces.
export function lowRank(A, k) {
  const pieces = svdTop(A, k);
  return A.map((row, i) => row.map((_, j) => (
    pieces.reduce((total, { s, u, v }) => total + s * u[i] * v[j], 0)
  )));
}

// Numbers to store for k pieces: each has one column, one row and one strength.
export function lowRankCount(rows, cols, k) {
  return k * (rows + cols + 1);
}

// Average of the squared differences between two tables.
export function meanSquaredDifference(A, B) {
  const [rows, cols] = shape(A);
  let total = 0;
  A.forEach((row, i) => row.forEach((value, j) => { total += (value - B[i][j]) ** 2; }));
  return total / (rows * cols);
}
