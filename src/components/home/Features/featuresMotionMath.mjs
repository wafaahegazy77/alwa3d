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

// Generic layout, in the design's vw units: lead-in, one step per card, then the closing jar scene.
const LEAD = 27;
const STEP = 29;
const TAIL = 55;
const sequenceWidth = (/** @type {number} */ count) => LEAD + STEP * (count - 1) + TAIL;

/**
 * Section height for any number of cards. Four cards keep the approved 170vw / 300vh.
 * @param {number} count
 */
export const featureHeight = (count) =>
  count === originalPositions.length ? "max(170vw, 300vh)" : `max(${sequenceWidth(count)}vw, ${60 + count * 60}vh)`;

/** @param {number} index @param {number} count */
export function featurePosition(index, count) {
  if (count === originalPositions.length) return originalPositions[index];
  const right = index % 2 === 0;
  return {
    left: right ? "72.8%" : "27.5%",
    top: `${((LEAD + STEP * index) / sequenceWidth(count) * 100).toFixed(2)}%`,
    rotation: right ? "3deg" : "-3deg",
  };
}

const originalJarKeys = [
  [17, 45.7, -17, 33.5],
  [42.8, 50, 0, 19.2],
  [55.1, 50, 3, 19.2],
  [67.5, 50, -2, 19.2],
];

/**
 * Jar stops: [top %, left %, rotation, width vw], one beside each card.
 * @param {number} count
 */
export function jarKeys(count) {
  if (count === originalJarKeys.length) return originalJarKeys.map((key) => [...key]);
  return Array.from({ length: count }, (_, index) => {
    const top = parseFloat(featurePosition(index, count).top);
    return index === 0 ? [top + 0.9, 45.7, -17, 33.5] : [top + 1.5, 50, index % 2 ? 0 : 3, 19.2];
  });
}
