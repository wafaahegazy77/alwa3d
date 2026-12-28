/**
 * Find the dash offset at the first path sample reaching a given height.
 * Samples contain the running maximum Y, so they are always sorted.
 * @param {number[]} samples
 * @param {number} length
 * @param {number} height
 */
export function pathOffsetAtProgress(samples, length, height) {
  if (!samples.length || !Number.isFinite(height)) return length;
  let low = 0;
  let high = samples.length - 1;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (samples[middle] >= height) high = middle;
    else low = middle + 1;
  }
  return samples.length === 1 ? (height <= samples[0] ? 0 : length) : length * (1 - low / (samples.length - 1));
}

const originalPositions = [
  { left: "72.8%", top: "16.1%", rotation: "3deg" },
  { left: "27.5%", top: "39.7%", rotation: "-3deg" },
  { left: "73.0%", top: "53.7%", rotation: "3deg" },
  { left: "27.8%", top: "67.4%", rotation: "-2deg" },
];

/** @param {number} index @param {number} count */
export function featurePosition(index, count) {
  if (count <= originalPositions.length && originalPositions[index]) return originalPositions[index];
  const right = index % 2 === 0;
  return {
    left: right ? "72.8%" : "27.5%",
    top: `${12 + (index / Math.max(count - 1, 1)) * 60}%`,
    rotation: right ? "3deg" : "-3deg",
  };
}
