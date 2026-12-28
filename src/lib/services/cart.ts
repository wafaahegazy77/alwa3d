import type { ApiCart } from "@/lib/api/types";
import { addToItems } from "@/lib/utils/cart.mjs";
import { readGuestCart, writeGuestCart, type GuestCartItem } from "./guest-cart";
import { requestJson } from "./request";

const COUPON_KEY = "alwaad_cart_coupon";

export const savedCoupon = () => {
  try { return sessionStorage.getItem(COUPON_KEY) ?? ""; } catch { return ""; }
};
export const saveCoupon = (code: string) => {
  try { if (code) sessionStorage.setItem(COUPON_KEY, code); else sessionStorage.removeItem(COUPON_KEY); } catch { /* Private mode: the coupon lasts for this page only. */ }
};

const read = (promise: Promise<{ data: ApiCart }>) => promise.then((reply) => reply.data);

/** Prices a list of items. Used for guests, whose cart lives in this browser. */
export const quoteCart = (items: GuestCartItem[], coupon: string, signal?: AbortSignal) =>
  read(requestJson<ApiCart>("/api/cart/quote", { method: "POST", body: { items, coupon_code: coupon || null }, signal, fallback: "تعذر تحميل السلة." }));

export const accountCart = {
  load: (coupon: string) => read(requestJson<ApiCart>(`/api/cart${coupon ? `?coupon_code=${encodeURIComponent(coupon)}` : ""}`, { fallback: "تعذر تحديث السلة." })),
  setQty: (id: number, qty: number, coupon: string) =>
    read(requestJson<ApiCart>(`/api/cart/items/${id}`, { method: "PATCH", body: { qty, coupon_code: coupon || null }, fallback: "تعذر تحديث كمية المنتج." })),
  remove: (id: number) => requestJson(`/api/cart/items/${id}`, { method: "DELETE", fallback: "تعذر حذف المنتج." }),
  clear: () => requestJson("/api/cart", { method: "DELETE", fallback: "تعذر إفراغ السلة." }),
  add: (product_id: number, package_id: number) =>
    requestJson("/api/cart/items", { method: "POST", body: { product_id, package_id, qty: 1 }, fallback: "تعذر إضافة المنتج." }),
};

export function addToGuestCart(productId: number, packageId: number) {
  writeGuestCart(addToItems(readGuestCart()?.items ?? [], productId, packageId));
}

/** Tells the header how many products the account's cart holds. */
export const announceCartCount = (count: number) => window.dispatchEvent(new CustomEvent("cart-count", { detail: count }));
