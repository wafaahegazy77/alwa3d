import test from 'node:test';
import assert from 'node:assert/strict';
import { pathOffsetAtProgress, featurePosition } from '../components/home/Features/featuresMotionMath.mjs';

test('path offset follows the first sample reaching the requested height', () => {
  const samples = [0.01, 0.2, 0.2, 0.55, 1];
  assert.equal(pathOffsetAtProgress(samples, 100, 0.2), 75);
  assert.equal(pathOffsetAtProgress(samples, 100, 0.5), 25);
  assert.equal(pathOffsetAtProgress(samples, 100, 2), 0);
  assert.equal(pathOffsetAtProgress([], 100, 0.5), 100);
});

test('additional API items receive distinct positions within the sequence', () => {
  const positions = Array.from({ length: 7 }, (_, i) => featurePosition(i, 7));
  assert.equal(new Set(positions.map((position) => position.top)).size, 7);
  assert.ok(positions.every((position) => parseFloat(position.top) < 75));
  assert.equal(featurePosition(0, 4).left, '72.8%');
});
