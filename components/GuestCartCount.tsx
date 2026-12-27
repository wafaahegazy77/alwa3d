"use client";
import { useEffect, useState } from "react";
import { readGuestCart } from "@/lib/guest-cart";

export default function GuestCartCount() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(readGuestCart()?.items.reduce((sum, item) => sum + item.qty, 0) ?? 0);
    update(); window.addEventListener("storage", update); window.addEventListener("guest-cart-changed", update);
    return () => { window.removeEventListener("storage", update); window.removeEventListener("guest-cart-changed", update); };
  }, []);
  return count ? <span className="num">{count}</span> : null;
}
