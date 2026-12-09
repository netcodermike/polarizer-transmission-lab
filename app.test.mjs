import assert from 'node:assert/strict';
import test from 'node:test';
import { filterIntensity, optimalMiddle } from './app.mjs';
test('the first polarizer transmits half of unpolarized light', () => {
  assert.deepEqual(filterIntensity([75]), [1, 0.5]);
  assert.deepEqual(filterIntensity([30, 30, 30]), [1, 0.5, 0.5, 0.5]);
});
test('an intermediate filter rotates the axis and restores some light', () => {
  assert.ok(filterIntensity([0, 90]).at(-1) < 1e-15);
  assert.ok(Math.abs(filterIntensity([0, 45, 90]).at(-1) - 0.125) < 1e-15);
  assert.throws(() => filterIntensity([]), RangeError);
});

test('wraps before subtracting angles and rejects incomplete input', () => {
  assert.deepEqual(filterIntensity([1e308, -1e308]), filterIntensity([1e308 % 180, -1e308 % 180]));
  assert.throws(() => filterIntensity([0, , 90]), RangeError);
});
test('optimal middle bisects the shorter angle between undirected axes', () => {
  const chosen = optimalMiddle(0, 135);
  assert.equal(chosen.angle, 157.5);
  assert.ok(Math.abs(chosen.intensity - .5 * Math.cos(Math.PI / 8) ** 4) < 1e-15);
  assert.equal(optimalMiddle(14, 194).intensity, .5);
  assert.throws(() => optimalMiddle(Infinity, 0), RangeError);
});
