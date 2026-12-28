// Original hero models in design order.
export const heroModels = [1, 2, 3].map((number) => ({
  model: `/images/modals/hero-prod-${number}.glb`,
}));

// Both the large scene and its selector use the same product asset.
/** @param {string | null | undefined} image @param {number} index */
export function heroProductMedia(image, index) {
  return image
    ? { type: "image", src: image }
    : { type: "model", src: heroModels[index].model };
}

// The first scene is rendered with the page so it is visible before GSAP loads.
export const heroInitialVectors = [
  [69.02, 18.96, 102], [7.34, 29.28, 93], [24.51, 33.69, 64],
  [79.08, 41.31, 126], [37.8, 58.69, 118], [92.08, 67.02, 121],
].map(([x, y, width], index) => ({
  src: `/images/vectors/p1-${index + 1}.png`,
  x, y, width: width / 865 * 100, front: width >= 105,
}));
