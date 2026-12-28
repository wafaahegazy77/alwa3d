import test from "node:test";
import assert from "node:assert/strict";
import { initialPackage, packageOffer } from "../lib/utils/packages.mjs";

const packages = [{ package_id: 1, price: 10 }, { package_id: 2, price: 18 }];

test("the first package shown is the API's default, or the first one", () => {
  assert.equal(initialPackage(packages, 2).package_id, 2);
  assert.equal(initialPackage(packages, 99).package_id, 1);
  assert.equal(initialPackage(packages, null).package_id, 1);
  assert.equal(initialPackage([], 1), null);
  assert.equal(initialPackage(undefined, 1), null);
});

test("an old price and a discount appear only when the API gives real ones", () => {
  assert.deepEqual(packageOffer({ price: 85, price_before_discount: 100, discount_percent: 15 }), { oldPrice: 100, discount: 15 });
  assert.deepEqual(packageOffer({ price: 85, price_before_discount: 85, discount_percent: 0 }), { oldPrice: null, discount: null });
  assert.deepEqual(packageOffer({ price: 85, price_before_discount: null }), { oldPrice: null, discount: null });
});
