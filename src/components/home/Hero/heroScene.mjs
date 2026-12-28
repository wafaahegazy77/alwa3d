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

// Background glow behind each product: inner, middle and outer stops.
export const heroThemes = [
  ["#6f8a78", "#3f5a4a", "#1F3328"],
  ["#7b7560", "#4a4638", "#201e17"],
  ["#6f9060", "#3c5a36", "#182717"],
];

// [x %, y %, width px] of each ingredient, measured on the artwork width of its scene.
const vectorScenes = [
  { width: 865, items: [[69.02, 18.96, 102], [7.34, 29.28, 93], [24.51, 33.69, 64], [79.08, 41.31, 126], [37.8, 58.69, 118], [92.08, 67.02, 121]] },
  { width: 865, items: [[69.02, 21.78, 98], [7.17, 30.94, 98], [24.28, 36.43, 76], [79.31, 43.89, 126], [37.86, 60.24, 111], [91.97, 68.16, 99]] },
  { width: 855, items: [[69.94, 22.73, 90], [7.31, 32.15, 101], [26.14, 40.17, 77], [80.64, 45.29, 103], [38.36, 61.57, 106], [91.93, 68.9, 106]] },
];

// Larger ingredients float in front of the jar, smaller ones behind it.
export const heroVectors = vectorScenes.map((scene, sceneIndex) =>
  scene.items.map(([x, y, width], index) => ({
    src: `/images/vectors/p${sceneIndex + 1}-${index + 1}.png`,
    x, y, width: width / scene.width * 100, front: width >= 105,
  })));

// The first scene is rendered with the page so it is visible before GSAP loads.
export const heroInitialVectors = heroVectors[0];
