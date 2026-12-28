import test from "node:test";
import assert from "node:assert/strict";
import { collectGallery } from "../lib/utils/gallery.mjs";

const resolve = (image) => image?.src ?? null;

test("the main image leads and CMS order is respected", () => {
  assert.deepEqual(collectGallery("main", [
    { sort: 2, image: { src: "c" } }, { sort: 0, image: { src: "a" } }, { sort: 1, image: { src: "b" } },
  ], resolve), ["main", "a", "b", "c"]);
});

test("empty and repeated entries are dropped", () => {
  assert.deepEqual(collectGallery("main", [
    { sort: 0, image: { src: null } }, { sort: 1, image: null }, { sort: 2, image: { src: "main" } },
  ], resolve), ["main"]);
  assert.deepEqual(collectGallery(null, null, resolve), []);
});
