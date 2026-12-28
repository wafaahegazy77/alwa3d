import test from "node:test";
import assert from "node:assert/strict";
import { activeFilters, parseFilters, productsHref, toApiQuery } from "../lib/utils/product-query.mjs";
import { pageList } from "../lib/utils/pages.mjs";

test("the address becomes the API's own parameters", () => {
  const state = parseFilters({ q: " كمون ", main_category_ids: ["1", "2"], package_ids: "4,5", price_min: "10", price_max: "50", rating_min: "4", discounted: "1", sort: "price_asc", page: "3" });
  assert.deepEqual(toApiQuery(state), {
    q: "كمون", main_category_ids: "1,2", package_ids: "4,5", price_min: "10", price_max: "50",
    rating_min: "4", discounted: "1", sort: "price_asc", page: "3", per_page: "30",
  });
});

test("invalid values are ignored", () => {
  const state = parseFilters({ main_category_ids: "x,-1,0,7,7", price_min: "-5", price_max: "abc", rating_min: "9", sort: "hack", page: "-2", discounted: "yes" });
  assert.deepEqual(toApiQuery(state), { main_category_ids: "7", sort: "newest", page: "1", per_page: "30" });
});

test("a reversed price range is put in order", () => {
  const { priceMin, priceMax } = parseFilters({ price_min: "90", price_max: "20" });
  assert.deepEqual([priceMin, priceMax], ["20", "90"]);
});

test("changing a filter returns to page one, and defaults stay out of the address", () => {
  const state = parseFilters({ rating_min: "4", page: "5" });
  assert.equal(productsHref(state, { sort: "top_rated" }), "/products?rating_min=4&sort=top_rated");
  assert.equal(productsHref(state, { page: 2 }), "/products?rating_min=4&page=2");
  assert.equal(productsHref(parseFilters({})), "/products");
});

test("each chip removes only its own filter", () => {
  const options = { categories: [{ id: 1, title: "بهارات", children: [{ id: 9, title: "مطحونة" }] }], packages: [{ id: 4, title: "250 جم" }] };
  const chips = activeFilters(parseFilters({ q: "هيل", main_category_ids: "1", sub_category_ids: "9", package_ids: "4", price_min: "10", discounted: "1" }), options);
  assert.deepEqual(chips.map((chip) => chip.label), ["بحث: هيل", "بهارات", "مطحونة", "250 جم", "السعر: من 10 ر.س", "عليه خصم"]);
  assert.ok(!chips[1].href.includes("main_category_ids") && chips[1].href.includes("sub_category_ids=9"));
});

test("page links stay short on long lists", () => {
  assert.deepEqual(pageList(1, 3), [1, 2, 3]);
  const long = pageList(10, 40);
  assert.equal(long[0], 1);
  assert.equal(long.at(-1), 40);
  assert.ok(long.includes(10) && long.includes(null) && long.length < 12);
});
