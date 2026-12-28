import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiCart, ApiCartItem } from "@/lib/api/types";
import { accountCart, announceCartCount, quoteCart, saveCoupon, savedCoupon } from "@/lib/services/cart";
import { readGuestCart, writeGuestCart } from "@/lib/services/guest-cart";
import { errorText, goToLogin, RequestError } from "@/lib/services/request";
import { clampQty } from "@/lib/utils/cart.mjs";

const QTY_DELAY_MS = 350;
export const lineKey = (item: Pick<ApiCartItem, "product_id" | "package_id">) => `${item.product_id}-${item.package_id}`;

/**
 * One cart interface for accounts and guests. Prices and totals always come from the
 * API. Requests run one after another, fast quantity clicks are joined into one request,
 * and a failure leaves the last confirmed cart on screen.
 */
export function useCart(initial: ApiCart | null, isGuest: boolean) {
  const [cart, setCart] = useState<ApiCart | null>(initial);
  const [drafts, setDrafts] = useState<Record<string, number>>({});
  const [coupon, setCoupon] = useState("");
  const [couponNote, setCouponNote] = useState<{ text: string; failed: boolean } | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(0);
  const [ready, setReady] = useState(!isGuest);

  const queue = useRef<Promise<void>>(Promise.resolve());
  const timers = useRef(new Map<string, number>());
  const couponRef = useRef("");
  const mounted = useRef(true);

  const accept = useCallback((next: ApiCart) => {
    if (!mounted.current) return;
    setCart(next);
    if (!isGuest) announceCartCount(next.totals.items_count);
  }, [isGuest]);

  const enqueue = useCallback((action: () => Promise<void>, onError?: (message: string) => void) => {
    setPending((count) => count + 1);
    const run = async () => {
      try {
        if (mounted.current) setError("");
        await action();
      } catch (reason) {
        if (!isGuest && reason instanceof RequestError && reason.status === 401) { goToLogin("/cart"); return; }
        if (mounted.current) (onError ?? setError)(errorText(reason, "تعذر تحديث السلة."));
      } finally {
        if (mounted.current) setPending((count) => count - 1);
      }
    };
    queue.current = queue.current.then(run);
    return queue.current;
  }, [isGuest]);

  const refresh = useCallback(async (code = couponRef.current) => {
    if (!isGuest) return accept(await accountCart.load(code));
    const items = readGuestCart()?.items ?? [];
    accept(items.length ? await quoteCart(items, code) : emptyCart);
  }, [accept, isGuest]);

  const applyCoupon = useCallback((input: string) => enqueue(async () => {
    const code = input.trim();
    const next = isGuest ? await quoteCart(readGuestCart()?.items ?? [], code) : await accountCart.load(code);
    const applied = !!next.coupon?.code;
    if (code && !applied) {
      if (couponRef.current === code) { couponRef.current = ""; setCoupon(""); saveCoupon(""); }
      throw new Error(next.coupon_error || "لم يتم تطبيق كود الخصم على السلة.");
    }
    couponRef.current = code;
    setCoupon(code);
    saveCoupon(code);
    accept(next);
    setCouponNote({ text: code ? "تم تطبيق كود الخصم." : "تم حذف كود الخصم.", failed: false });
  }, (text) => setCouponNote({ text, failed: true })), [accept, enqueue, isGuest]);

  useEffect(() => {
    mounted.current = true;
    const pendingTimers = timers.current;
    const stored = savedCoupon();
    if (isGuest) void enqueue(() => refresh()).then(() => { if (mounted.current) setReady(true); });
    if (stored && (isGuest ? readGuestCart() : initial?.items.length)) void applyCoupon(stored);
    return () => {
      mounted.current = false;
      pendingTimers.forEach((timer) => window.clearTimeout(timer));
      pendingTimers.clear();
    };
    // Runs once: later changes go through the actions below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dropDraft = (key: string) => setDrafts(({ [key]: _done, ...rest }) => rest);

  const setQty = (item: ApiCartItem, value: number) => {
    const key = lineKey(item);
    const qty = clampQty(value);
    setDrafts((all) => ({ ...all, [key]: qty }));
    window.clearTimeout(timers.current.get(key));
    timers.current.set(key, window.setTimeout(() => {
      timers.current.delete(key);
      void enqueue(async () => {
        try {
          if (!isGuest) accept(await accountCart.setQty(item.id!, qty, couponRef.current));
          else {
            const items = (readGuestCart()?.items ?? []).map((line) => lineKey(line) === key ? { ...line, qty } : line);
            const next = await quoteCart(items, couponRef.current);
            writeGuestCart(items);
            accept(next);
          }
        } finally {
          // A newer click has its own timer and keeps its number on screen.
          if (mounted.current && !timers.current.has(key)) dropDraft(key);
        }
      });
    }, QTY_DELAY_MS));
  };

  const remove = (item: ApiCartItem) => {
    const key = lineKey(item);
    window.clearTimeout(timers.current.get(key));
    timers.current.delete(key);
    dropDraft(key);
    return enqueue(async () => {
      if (isGuest) writeGuestCart((readGuestCart()?.items ?? []).filter((line) => lineKey(line) !== key));
      else await accountCart.remove(item.id!);
      await refresh();
    });
  };

  const clear = () => enqueue(async () => {
    if (isGuest) writeGuestCart([]);
    else await accountCart.clear();
    couponRef.current = "";
    setCoupon("");
    setCouponNote(null);
    saveCoupon("");
    await refresh();
  });

  return {
    cart, coupon, couponNote, error, ready, busy: pending > 0,
    qtyOf: (item: ApiCartItem) => drafts[lineKey(item)] ?? item.qty,
    setQty, remove, clear, applyCoupon, retry: () => enqueue(() => refresh()),
  };
}

const emptyCart: ApiCart = {
  items: [],
  totals: { items_count: 0, units_count: 0, subtotal: 0, discount: 0, delivery_fee: null, is_free_delivery: false, total: 0 },
};
