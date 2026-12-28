import test from "node:test";
import assert from "node:assert/strict";
import { addToItems, canCheckout, clampQty, shippingProgress, validCartItems } from "../lib/utils/cart.mjs";

test("quantities stay whole and between 1 and 99", () => {
  assert.deepEqual([0, -4, 1, 2.9, 99, 250, "7", "abc", NaN].map(clampQty), [1, 1, 1, 2, 99, 99, 7, 1, 1]);
});

test("checkout follows the API's minimum order and availability", () => {
  const items = [{ is_available: true }];
  assert.equal(canCheckout({ items }), true);
  assert.equal(canCheckout({ items: [] }), false);
  assert.equal(canCheckout({ items, min_order: { is_met: false } }), false);
  assert.equal(canCheckout({ items: [...items, { is_available: false }] }), false);
});

test("free delivery progress never leaves 0 to 100", () => {
  assert.equal(shippingProgress(null), null);
  assert.equal(shippingProgress({ enabled: false, threshold: 200, remaining: 50 }), null);
  assert.equal(shippingProgress({ enabled: true, threshold: 200, remaining: 50 }), 75);
  assert.equal(shippingProgress({ enabled: true, threshold: 200, remaining: 0 }), 100);
  assert.equal(shippingProgress({ enabled: true, threshold: 200, remaining: 900 }), 0);
  assert.equal(shippingProgress({ enabled: true, threshold: 0, remaining: 0 }), 100);
});

test("damaged guest carts keep only valid lines", () => {
  const good = { product_id: 1, package_id: 2, qty: 3 };
  assert.deepEqual(validCartItems([good, null, { product_id: 1 }, { ...good, qty: 0 }, { ...good, qty: 100 }, { ...good, package_id: "2" }]), [good]);
  assert.deepEqual(validCartItems("nope"), []);
});

test("adding the same package joins its line, and another package gets its own", () => {
  const once = addToItems([], 5, 1);
  const twice = addToItems(once, 5, 1);
  assert.deepEqual(twice, [{ product_id: 5, package_id: 1, qty: 2 }]);
  assert.equal(addToItems(twice, 5, 2).length, 2);
  assert.equal(once[0].qty, 1);
  assert.throws(() => addToItems([{ product_id: 5, package_id: 1, qty: 99 }], 5, 1));
});
