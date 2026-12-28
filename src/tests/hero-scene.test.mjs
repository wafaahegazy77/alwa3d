import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { heroInitialVectors, heroModels, heroProductMedia } from "../components/home/Hero/heroScene.mjs";

test("the original three hero models remain available", () => {
  assert.equal(heroModels.length, 3);
  for (const [index, { model }] of heroModels.entries()) {
    assert.equal(model, `/images/modals/hero-prod-${index + 1}.glb`);
    const bytes = readFileSync(new URL(`../../public${model}`, import.meta.url));
    assert.equal(bytes.toString("ascii", 0, 4), "glTF");
  }
});

test("all first-frame vector images exist for instant hero rendering", () => {
  assert.equal(heroInitialVectors.length, 6);
  for (const vector of heroInitialVectors) {
    assert.ok(existsSync(new URL(`../../public${vector.src}`, import.meta.url)), vector.src);
  }
});

test("hero and selector share the CMS image, falling back to the same 3D asset", () => {
  for (const [index, model] of heroModels.entries()) {
    const image = `https://example.com/products/${index}.webp`;
    assert.deepEqual(heroProductMedia(image, index), { type: "image", src: image });
    assert.deepEqual(heroProductMedia(null, index), { type: "model", src: model.model });
  }
});
