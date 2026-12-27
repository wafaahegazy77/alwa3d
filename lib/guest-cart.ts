export type GuestCartItem = { product_id: number; package_id: number; qty: number };
type GuestCart = { items: GuestCartItem[]; key: string };
const storageKey = "alwaad_guest_cart_v1";

export function readGuestCart(): GuestCart | null {
  if (typeof window === "undefined") return null;
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "null") as GuestCart | null;
    if (!value || !Array.isArray(value.items) || typeof value.key !== "string") return null;
    const items = value.items.filter(item => Number.isSafeInteger(item.product_id) && item.product_id > 0 && Number.isSafeInteger(item.package_id) && item.package_id > 0 && Number.isSafeInteger(item.qty) && item.qty > 0 && item.qty <= 99);
    return items.length ? { items, key: value.key } : null;
  } catch { return null; }
}

export function writeGuestCart(items: GuestCartItem[]) {
  if (items.length) localStorage.setItem(storageKey, JSON.stringify({ items, key: crypto.randomUUID() }));
  else localStorage.removeItem(storageKey);
  window.dispatchEvent(new Event("guest-cart-changed"));
}

export async function mergeGuestCart() {
  const cart = readGuestCart();
  if (!cart) return false;
  const response = await fetch("/api/cart/merge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: cart.items, idempotency_key: cart.key }) });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر دمج سلة الزائر.");
  if (readGuestCart()?.key === cart.key) writeGuestCart([]);
  if (Array.isArray(result.skipped) && result.skipped.length) {
    sessionStorage.setItem("alwaad_cart_merge_notice", "تم دمج السلة، وبعض المنتجات لم تعد متاحة. راجع سلتك.");
    throw new Error("تم دمج السلة مع تخطي بعض المنتجات غير المتاحة.");
  }
  return true;
}
