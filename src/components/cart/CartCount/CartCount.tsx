"use client";

import { useEffect, useState } from "react";
import { readGuestCart } from "@/lib/services/guest-cart";

/** Badge on the cart icon. `initial` is the account's count, and guests are counted in the browser. */
export default function CartCount({ initial, className }: { initial?: number; className: string }) {
  const isGuest = initial === undefined;
  const [count, setCount] = useState(initial ?? 0);
  useEffect(() => {
    if (!isGuest) {
      const update = (event: Event) => setCount((event as CustomEvent<number>).detail);
      window.addEventListener("cart-count", update);
      return () => window.removeEventListener("cart-count", update);
    }
    const update = () => setCount(readGuestCart()?.items.length ?? 0);
    update();
    window.addEventListener("storage", update);
    window.addEventListener("guest-cart-changed", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("guest-cart-changed", update);
    };
  }, [isGuest]);
  return count ? <span className={className}>{count}</span> : null;
}
