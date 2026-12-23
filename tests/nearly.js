// A helper for the tests: compares numbers, lists and tables with a small tolerance.
// Computers store most decimals only nearly, so 6.1 may come out as 6.100000000000012.
import assert from 'node:assert/strict';

export function nearly(actual, expected, tolerance = 1e-9, where = 'value') {
  if (Array.isArray(expected)) {
    assert.ok(Array.isArray(actual), `${where} should be a list`);
    assert.equal(actual.length, expected.length, `${where} has the wrong length`);
    expected.forEach((item, i) => nearly(actual[i], item, tolerance, `${where}[${i}]`));
    return;
  }
  assert.ok(
    typeof actual === 'number' && Math.abs(actual - expected) <= tolerance,
    `${where}: got ${actual}, expected ${expected} (within ${tolerance})`,
  );
}
