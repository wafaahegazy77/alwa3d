import test from "node:test";
import assert from "node:assert/strict";
import { APPROVED_VIDEO, bannerMedia } from "../components/home/Banner/bannerMedia.mjs";
import { featureHeight, featurePosition, jarKeys } from "../components/home/Features/featuresMotionMath.mjs";
import { heroProducts } from "../components/home/Hero/heroProducts.mjs";
import { heroProductMedia } from "../components/home/Hero/heroScene.mjs";

test("the hero prefers featured products, then best sellers, then the newest", () => {
  assert.deepEqual(heroProducts([1, 2, 3, 4], [5], [6]), [1, 2, 3]);
  assert.deepEqual(heroProducts([], [5], [6]), [5]);
  assert.deepEqual(heroProducts(null, null, [6]), [6]);
  assert.deepEqual(heroProducts(null, [], undefined), []);
});

test("a hero product shows its own picture, and the 3D jar only without one", () => {
  assert.deepEqual(heroProductMedia("/a.png", 0), { type: "image", src: "/a.png" });
  assert.equal(heroProductMedia(null, 1).type, "model");
});

test("the banner uses the CMS film, then its picture, then the approved film", () => {
  assert.deepEqual(bannerMedia({ media: "/a.mp4", image: "/a.jpg" }), { type: "video", src: "/a.mp4", poster: "/a.jpg" });
  assert.equal(bannerMedia({ media: "/stream", type: "video" }).type, "video");
  assert.deepEqual(bannerMedia({ image: "/a.jpg" }), { type: "image", src: "/a.jpg", poster: null });
  assert.equal(bannerMedia({ image: "/clip.webm" }).type, "video");
  assert.equal(bannerMedia({}).src, APPROVED_VIDEO);
});

test("the feature sequence fits any number of cards", () => {
  assert.equal(featureHeight(4), "max(170vw, 300vh)");
  for (const count of [1, 2, 3, 5, 7, 10]) {
    const keys = jarKeys(count);
    assert.equal(keys.length, count);
    keys.forEach(([top], index) => {
      assert.ok(top > (keys[index - 1]?.[0] ?? 0) && top < 90, `${count} cards, stop ${index}: ${top}`);
      assert.ok(Math.abs(top - parseFloat(featurePosition(index, count).top)) < 2);
    });
  }
});
