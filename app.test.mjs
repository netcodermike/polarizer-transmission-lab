import assert from 'node:assert/strict';
import test from 'node:test';
import { filterIntensity } from './app.mjs';
test('the first polarizer transmits half of unpolarized light', () => {
  assert.deepEqual(filterIntensity([75]), [1, 0.5]);
  assert.deepEqual(filterIntensity([30, 30, 30]), [1, 0.5, 0.5, 0.5]);
});
test('an intermediate filter rotates the axis and restores some light', () => {
  assert.ok(filterIntensity([0, 90]).at(-1) < 1e-15);
  assert.ok(Math.abs(filterIntensity([0, 45, 90]).at(-1) - 0.125) < 1e-15);
  assert.throws(() => filterIntensity([]), RangeError);
});
