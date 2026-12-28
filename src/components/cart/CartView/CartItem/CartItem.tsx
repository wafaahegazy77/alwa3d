"use client";

import { useRef } from "react";
import type { ApiCartItem } from "@/lib/api/types";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { MAX_QTY } from "@/lib/utils/cart.mjs";
import { scoped } from "@/lib/utils/cx";
import styles from "../Cart.module.scss";

const cx = scoped(styles);

export default function CartItem({ item, qty, onQty, onRemove }: {
  item: ApiCartItem;
  qty: number;
  onQty: (qty: number) => void;
  onRemove: () => Promise<void>;
}) {
  const row = useRef<HTMLElement>(null);
  const unavailable = item.is_available === false;
  const href = `/products/${item.product_id}`;

  const remove = async () => {
    const element = row.current;
    if (element && !prefersReducedMotion()) await gsap.to(element, { x: -60, opacity: 0, duration: 0.25, ease: "power2.in" });
    await onRemove();
    // Still here means the request failed, so the row comes back.
    if (row.current) gsap.set(row.current, { clearProps: "transform,opacity" });
  };

  return (
    <article data-motion="row" className={cx("cart_item")} ref={row}>
      <a href={href} className={cx("cart_item_image")} tabIndex={-1} aria-hidden="true"><img src={item.image?.original || "/images/prod-default.png"} alt="" /></a>
      <div className={cx("cart_item_info")}>
        <span className={cx("cart_item_category")}>{item.category}</span>
        <h3><a href={href}>{item.title}</a></h3>
        <span className={cx("cart_item_size")}>{item.package_title}</span>
        <p className={cx("cart_item_unit_price")}><strong>{Number(item.unit_price).toFixed(2)}</strong> <span>ر.س / العبوة</span></p>
        {unavailable && <span className={cx("cart_item_unavailable")}>المنتج غير متاح حاليًا</span>}
      </div>
      <div className={cx("cart_item_controls")}>
        <div className={cx("cart_quantity")} role="group" aria-label={`كمية ${item.title}`}>
          <button type="button" aria-label={`تقليل كمية ${item.title}`} disabled={qty <= 1 || unavailable} onClick={() => onQty(qty - 1)}><i className="fa-solid fa-minus" aria-hidden="true" /></button>
          <input type="number" min="1" max={MAX_QTY} inputMode="numeric" aria-label={`كمية ${item.title}`} disabled={unavailable} value={qty} onChange={(event) => { if (event.target.value) onQty(Number(event.target.value)); }} />
          <button type="button" aria-label={`زيادة كمية ${item.title}`} disabled={qty >= MAX_QTY || unavailable} onClick={() => onQty(qty + 1)}><i className="fa-solid fa-plus" aria-hidden="true" /></button>
        </div>
        <strong className={cx("cart_item_total")}><span>{Number(item.line_total).toFixed(2)}</span> <span>ر.س</span></strong>
        <button type="button" className={cx("cart_remove_btn")} aria-label={`حذف ${item.title}`} onClick={() => void remove()}><i className="fa-light fa-xmark" aria-hidden="true" /></button>
      </div>
    </article>
  );
}
