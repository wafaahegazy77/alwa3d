"use client";
import { useEffect, useRef, useState } from "react";
import { mergeGuestCart, readGuestCart, writeGuestCart, type GuestCartItem } from "@/lib/guest-cart";
import type { ApiCart } from "@/lib/api/server";

export function GuestCart() {
  const [items, setItems] = useState<GuestCartItem[] | null>(null);
  const [cart, setCart] = useState<ApiCart | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { setItems(readGuestCart()?.items ?? []); }, []);
  useEffect(() => {
    if (!items?.length) { setCart(null); return; }
    const controller = new AbortController();
    setCart(null); setError("");
    fetch("/api/cart/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }), signal: controller.signal })
      .then(async response => { const result = await response.json(); if (!response.ok || !result.success) throw new Error(result.message || "تعذر تحميل السلة."); setCart(result.data); })
      .catch(err => { if (!controller.signal.aborted) setError(err.message || "تعذر تحميل السلة."); });
    return () => controller.abort();
  }, [items]);
  function update(index: number, qty: number) {
    if (!items) return;
    const next = items.map((item, i) => i === index ? { ...item, qty } : item).filter(item => item.qty > 0);
    writeGuestCart(next); setItems(next);
  }
  return <main className="container section guest_cart"><h1 className="section_title">سلة التسوق</h1>
    {!items ? <p>جارٍ التحميل…</p> : !items.length ? <><p>سلتك فارغة.</p><a href="/products" className="butn primary_butn">تصفح المنتجات</a></> : <>
      {error && <p role="alert">{error}</p>}
      {items.map((item, index) => { const product = cart?.items.find(entry => entry.product_id === item.product_id && entry.package_id === item.package_id); return <article className="guest_cart_item" key={`${item.product_id}-${item.package_id}`}>
        {product?.image?.original && <img src={product.image.original} alt=""/>}<div><h2>{product?.title || `منتج ${item.product_id}`}</h2><p>{product?.package_title}</p></div>
        <button type="button" onClick={() => update(index, item.qty - 1)} aria-label="تقليل الكمية">−</button><span>{item.qty}</span><button type="button" disabled={item.qty >= 99} onClick={() => update(index, item.qty + 1)} aria-label="زيادة الكمية">+</button>
        <button type="button" onClick={() => update(index, 0)}>حذف</button>
      </article>; })}
      {cart && <p>المجموع {Number(cart.totals.subtotal).toFixed(2)} ر.س</p>}
      <a href="/auth?next=/checkout" className="butn primary_butn">سجّل الدخول لإتمام الطلب</a> <a href="/products" className="butn primary_border_butn">متابعة التسوق</a>
    </>}
  </main>;
}

export function PendingGuestCart() {
  const started = useRef(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  async function merge() {
    setBusy(true); setError("");
    try { if (await mergeGuestCart()) window.location.reload(); }
    catch (err) { setError(err instanceof Error ? err.message : "تعذر دمج السلة."); }
    finally { setBusy(false); }
  }
  useEffect(() => { if (!started.current) { started.current = true; const message = sessionStorage.getItem("alwaad_cart_merge_notice"); if (message) { setNotice(message); sessionStorage.removeItem("alwaad_cart_merge_notice"); } if (readGuestCart()) void merge(); } }, []);
  return <>{notice && <p role="status">{notice}</p>}{error ? <p role="alert">{error} {readGuestCart() && <button type="button" disabled={busy} onClick={() => void merge()}>إعادة الدمج</button>}</p> : busy ? <p role="status">جارٍ دمج السلة…</p> : null}</>;
}
