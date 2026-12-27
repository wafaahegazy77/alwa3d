"use client";
import { useRef, useState } from "react";
import { readGuestCart, writeGuestCart } from "@/lib/guest-cart";

export default function AddToCartButton({ productId, packageId, loggedIn }: { productId: number; packageId: number; loggedIn: boolean }) {
  const button = useRef<HTMLButtonElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function add() {
    if (busy) return;
    const selected = button.current?.closest(".data_box")?.querySelector<HTMLInputElement>("input[data-product-package]:checked");
    const chosen = Number(selected?.value || packageId);
    setBusy(true); setError("");
    try {
      if (loggedIn) {
        const response = await fetch("/api/cart/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product_id: productId, package_id: chosen, qty: 1 }) });
        const result = await response.json().catch(() => null);
        if (response.status === 401) { window.location.assign(`/auth?next=${encodeURIComponent(window.location.pathname)}`); return; }
        if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر إضافة المنتج.");
      } else {
        const items = readGuestCart()?.items ?? [];
        const existing = items.find(item => item.product_id === productId && item.package_id === chosen);
        if (existing) { if (existing.qty >= 99) throw new Error("وصلت للحد الأقصى للكمية."); existing.qty++; }
        else items.push({ product_id: productId, package_id: chosen, qty: 1 });
        writeGuestCart(items);
      }
      window.location.assign("/cart");
    } catch (err) { setError(err instanceof Error ? err.message : "تعذر إضافة المنتج."); setBusy(false); }
  }
  return <><button ref={button} type="button" className="product_action_btn add_to_cart_btn" disabled={busy} onClick={() => void add()}><i className="fa-light fa-cart-shopping"/> {busy ? "جارٍ الإضافة…" : "أضف للسلة"}</button>{error && <p role="alert" className="is_error">{error}</p>}</>;
}
