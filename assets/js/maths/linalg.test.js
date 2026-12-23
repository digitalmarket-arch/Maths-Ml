import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  add, subtract, scale, dot, norm, cosine, angleDegrees, matVec, transpose, matMul, shape, shapesFit,
  det2, eigen2, svdTop, lowRank, lowRankCount, meanSquaredDifference,
} from './linalg.js';
import { nearly } from '../../../tests/nearly.js';

test('adding, subtracting and stretching lists', () => {
  assert.deepEqual(add([1, 2], [3, 5]), [4, 7]);
  assert.deepEqual(subtract([3, 5], [1, 2]), [2, 3]);
  assert.deepEqual(scale([3, -4], 2), [6, -8]);
});

test('dot product, length and cosine', () => {
  assert.equal(dot([2, 1, 3], [50, 120, 40]), 340);
  assert.equal(norm([3, 4]), 5);
  nearly(cosine([3, 4], [4, 3]), 0.96);
  nearly(angleDegrees([1, 0], [0, 1]), 90, 1e-6);
  nearly(angleDegrees([1, 0], [-1, 0]), 180, 1e-6);
  nearly(angleDegrees([1, 1], [2, 2]), 0, 1e-6);
});

test('matrix times vector', () => {
  assert.deepEqual(matVec([[1, 2], [3, 4]], [5, 6]), [17, 39]);
  assert.deepEqual(matVec([[50, 120, 40], [52, 110, 44]], [2, 1, 3]), [340, 346]);
});

test('matrix times matrix: the order matters', () => {
  assert.deepEqual(matMul([[1, 2], [3, 4]], [[5, 6], [7, 8]]), [[19, 22], [43, 50]]);
  assert.deepEqual(matMul([[5, 6], [7, 8]], [[1, 2], [3, 4]]), [[23, 34], [31, 46]]);
});

test('transpose, shape and whether two shapes fit', () => {
  const table = [[1, 2, 3], [4, 5, 6]];
  assert.deepEqual(transpose(table), [[1, 4], [2, 5], [3, 6]]);
  assert.deepEqual(shape(table), [2, 3]);
  assert.ok(shapesFit(table, transpose(table)));
  assert.ok(!shapesFit(table, table));
  assert.equal(det2([[1, 2], [3, 4]]), -2);
});

test('eigenvectors of [[2, 1], [1, 2]]', () => {
  const [first, second] = eigen2([[2, 1], [1, 2]]);
  const half = Math.SQRT1_2;
  nearly([first.value, second.value], [3, 1]);
  nearly(first.vector, [half, half]);
  nearly(second.vector, [half, -half]);
});

test('eigenvectors of a table that is not symmetric, and of a plain stretch', () => {
  const table = [[4, 1], [2, 3]];
  for (const { value, vector } of eigen2(table)) {
    nearly(matVec(table, vector), scale(vector, value));
    nearly(norm(vector), 1);
    assert.ok(vector[0] > 0 || (vector[0] === 0 && vector[1] > 0));
  }
  const stretch = eigen2([[2, 0], [0, 5]]);
  nearly([stretch[0].value, stretch[1].value], [5, 2]);
  nearly(stretch[0].vector, [0, 1]);
  nearly(stretch[1].vector, [1, 0]);
  nearly(eigen2([[3, 0], [0, 3]]).map((e) => e.value), [3, 3]);
});

test('a quarter turn keeps no arrow in its direction', () => {
  assert.equal(eigen2([[0, -1], [1, 0]]), null);
});

test('one column times one row is rebuilt from one piece', () => {
  const table = [[2, 4, 6], [1, 2, 3], [3, 6, 9]];
  nearly(lowRank(table, 1), table, 1e-9);
  assert.equal(svdTop(table, 1).length, 1);
});

test('more pieces never make the copy worse', () => {
  const table = [[3, 1, 2, 0], [1, 4, 0, 2], [2, 0, 5, 1], [0, 2, 1, 3]];
  const gaps = [1, 2, 3, 4].map((k) => meanSquaredDifference(table, lowRank(table, k)));
  assert.ok(gaps[0] > gaps[1] && gaps[1] > gaps[2]);
  assert.ok(gaps[3] < 1e-12, 'all pieces together give the table back');
  const strengths = svdTop(table, 4).map((piece) => piece.s);
  assert.deepEqual(strengths, [...strengths].sort((a, b) => b - a));
});

test('numbers to store for a table made of k pieces', () => {
  assert.equal(lowRankCount(100, 100, 5), 1005);
  assert.equal(meanSquaredDifference([[1, 2]], [[1, 4]]), 2);
});
