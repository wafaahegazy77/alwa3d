import test from "node:test";
import assert from "node:assert/strict";
import { apiErrorMessage } from "../lib/utils/api-errors.mjs";
import { cancelReasons, orderStatus } from "../lib/utils/order-status.mjs";
import { toApiPhone } from "../lib/utils/phone.mjs";
import { safeNext } from "../lib/utils/safe-next.mjs";

test("every common way of writing a Saudi mobile gives the API's format", () => {
  for (const value of ["0550004586", "550004586", "966550004586", "+966 55 000 4586", "00966550004586", "٠٥٥٠٠٠٤٥٨٦"]) assert.equal(toApiPhone(value), "966550004586");
});

test("login never sends the visitor to another site", () => {
  const site = "https://shop.test";
  assert.equal(safeNext("/checkout?coupon=A", site), "/checkout?coupon=A");
  for (const value of ["https://evil.test", "//evil.test", "/\\evil.test", "javascript:alert(1)", "", null, undefined]) {
    assert.equal(safeNext(value, site), "/profile", String(value));
  }
});

test("API validation errors are shown in full, with a fallback for empty replies", () => {
  assert.match(apiErrorMessage({ success: false, message: "خطأ", errors: { email: ["البريد مستخدم."] } }, "تعذر"), /البريد مستخدم/);
  assert.equal(apiErrorMessage({ success: false, message: "الرمز غير صحيح." }, "تعذر"), "الرمز غير صحيح.");
  assert.equal(apiErrorMessage(null, "تعذر"), "تعذر");
});

test("known order states keep their style and an unknown one still renders", () => {
  for (const status of ["new", "delivered", "cancelled", "something_else"]) {
    const view = orderStatus(status);
    assert.ok(view.style && view.icon && view.image, status);
  }
  assert.ok(cancelReasons.some(({ value }) => value === "other"));
  assert.ok(cancelReasons.some(({ value }) => value === "edit_items_or_address"));
});
