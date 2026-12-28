import test from 'node:test';
import assert from 'node:assert/strict';
import { featureHeight, featurePosition, pathOffsetAtProgress } from '../components/home/Features/featuresMotionMath.mjs';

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
  // The last card leaves the closing jar scene the same 55vw it has in the design.
  const height = parseFloat(featureHeight(7).slice(4));
  assert.ok(height * (1 - parseFloat(positions[6].top) / 100) >= 54.9);
  assert.equal(featurePosition(0, 4).left, '72.8%');
});
