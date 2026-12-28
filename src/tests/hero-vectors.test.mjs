import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { heroModels, heroThemes, heroVectors } from "../components/home/Hero/heroScene.mjs";

test("every product scene has a theme and six existing ingredients", () => {
  assert.equal(heroVectors.length, heroModels.length);
  assert.equal(heroThemes.length, heroModels.length);
  for (const scene of heroVectors) {
    assert.equal(scene.length, 6);
    for (const { src } of scene) assert.ok(existsSync(new URL(`../../public${src}`, import.meta.url)), src);
  }
});
