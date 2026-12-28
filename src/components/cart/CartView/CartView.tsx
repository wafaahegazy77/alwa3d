"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/hooks/useCart";
import type { ApiCart } from "@/lib/api/types";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { canCheckout, shippingProgress } from "@/lib/utils/cart.mjs";
import { scoped } from "@/lib/utils/cx";
import styles from "./Cart.module.scss";
import CartItem from "./CartItem/CartItem";
import CouponForm from "./CouponForm/CouponForm";
import PendingGuestCart from "./PendingGuestCart/PendingGuestCart";

const cx = scoped(styles);
const money = (value: number | null | undefined) => `${Number(value || 0).toFixed(2)} ر.س`;

/** The same cart page for accounts and guests. `initial` is null for guests. */
export default function CartView({ initial }: { initial: ApiCart | null }) {
  const isGuest = initial === null;
  const view = useCart(initial, isGuest);
  const { cart, busy } = view;
  const total = useRef<HTMLSpanElement>(null);
  const amount = cart?.totals.total;
  const previousAmount = useRef(amount);
  const [notice, setNotice] = useState("");

  // A small pulse shows that the total really changed.
  useEffect(() => {
    if (previousAmount.current === amount) return;
    previousAmount.current = amount;
    if (!total.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(total.current, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out", clearProps: "transform,opacity" });
    return () => { tween.revert(); };
  }, [amount]);

  if (!view.ready || (!cart && busy)) return <p className="text-center py-5" role="status">جارٍ تحميل السلة…</p>;
  if (!cart) {
    return (
      <div className="text-center py-5" role="alert">
        <h2 className="color_primary fsz-25">تعذر تحميل السلة</h2>
        <p className="mb-3">{view.error} منتجاتك محفوظة ولم تُحذف.</p>
        <button type="button" className="butn primary_border_butn mx-auto" onClick={() => void view.retry()}>إعادة المحاولة</button>
      </div>
    );
  }

  const { items, totals } = cart;
  const progress = shippingProgress(cart.free_delivery);
  const remaining = cart.free_delivery?.remaining ?? 0;
  const allowed = canCheckout(cart);
  const checkoutPath = `/checkout${view.coupon ? `?coupon=${encodeURIComponent(view.coupon)}` : ""}`;

  return (
    <div className={cx("cart_content")} aria-busy={busy}>
      {!isGuest && <PendingGuestCart />}
      <div className="row g-4">
        <div className={items.length ? "col-lg-8" : "col-12"}>
          <div data-motion="panel" className={cx("cart_items_card")}>
            <div className={cx("cart_items_header mb-4")}>
              <h1>منتجات السلة <span>({totals.units_count} منتجات)</span></h1>
              {items.length > 0 && <button type="button" className={cx("cart_clear_btn")} disabled={busy} onClick={() => void view.clear()}><i className="fa-light fa-trash-can" aria-hidden="true" /><span>إفراغ السلة</span></button>}
            </div>
            {items.length > 0 && progress !== null && (
              <div className={cx("cart_shipping_progress mx-4")}>
                <div className={cx("cart_shipping_progress_text")}>
                  <p>{remaining > 0 ? <>باقي <strong>{money(remaining)}</strong> على الشحن المجاني</> : <strong>مبروك! الشحن مجاني</strong>}</p>
                </div>
                <div className={cx("progress cart_progress_track")} role="progressbar" aria-label="التقدم نحو الشحن المجاني" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                  <div className={cx("progress-bar cart_progress_bar")} style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
            {view.error && <p className="text-danger px-4" role="alert">{view.error}</p>}
            {items.length > 0 ? (
              <div className={cx("cart_items_list")}>
                {items.map((item) => (
                  <CartItem key={`${item.product_id}-${item.package_id}`} item={item} qty={view.qtyOf(item)}
                    onQty={(qty) => view.setQty(item, qty)} onRemove={() => view.remove(item)} />
                ))}
              </div>
            ) : (
              <div className={cx("cart_empty_state")}>
                <span className={cx("cart_empty_icon")}><i className="fa-light fa-basket-shopping" aria-hidden="true" /></span>
                <h2>سلة التسوق فارغة</h2><p>أضف المنتجات التي تحتاجها لمتابعة التسوق.</p>
                <a href="/products" className="butn primary_butn">تصفح المنتجات</a>
              </div>
            )}
          </div>
        </div>

        {items.length > 0 && <div className="col-lg-4">
          <aside data-motion="summary" className={cx("checkout_summary")} aria-label="ملخص الطلب">
            <div className={cx("checkout_summary_header")}><span className={cx("checkout_summary_icon")}><i className="fa-light fa-receipt" aria-hidden="true" /></span><h2>ملخص الطلب</h2></div>
            <CouponForm applied={view.coupon} busy={busy} note={view.couponNote} onApply={view.applyCoupon} />
            <div className={cx("checkout_summary_rows")}>
              <div data-motion-part="line" className={cx("checkout_summary_row")}><span>المجموع <small>({totals.units_count} منتجات)</small></span><strong>{money(totals.subtotal)}</strong></div>
              <div data-motion-part="line" className={cx("checkout_summary_row")}><span>الخصم</span><strong>{money(totals.discount)}</strong></div>
              <div data-motion-part="line" className={cx("checkout_summary_row")}><span>التوصيل</span><strong>{totals.is_free_delivery ? "مجاني" : totals.delivery_fee == null ? "يُحدد حسب العنوان" : money(totals.delivery_fee)}</strong></div>
            </div>
            <div className={cx("checkout_summary_total")}><span>الإجمالي</span><strong aria-live="polite"><span ref={total} className="d-inline-block">{Number(totals.total).toFixed(2)}</span> <small>ر.س</small></strong></div>
            {cart.min_order && !cart.min_order.is_met && <p className={cx("cart_min_order_message")}>الحد الأدنى للطلب {money(cart.min_order.amount)}.</p>}
            {notice && !allowed && <p className="text-danger" role="alert">{notice}</p>}
            <a href={isGuest ? `/auth?next=${encodeURIComponent(checkoutPath)}` : checkoutPath} className={cx("checkout_submit_btn", (!allowed || busy) && "disabled")} aria-disabled={!allowed || busy}
              onClick={(event) => {
                if (allowed && !busy) return;
                event.preventDefault();
                if (!allowed) setNotice("تأكد من توفر المنتجات وإكمال الحد الأدنى للطلب أولًا.");
              }}>
              <span>{isGuest ? "سجّل الدخول لإتمام الطلب" : "الدفع"}</span><i className="fa-light fa-arrow-left" aria-hidden="true" />
            </a>
          </aside>
        </div>}
      </div>
      <div className={cx("cart_bottom_continue")}><a href="/products" className={cx("cart_continue_link")}><i className="fa-light fa-chevron-right" aria-hidden="true" /><span>متابعة التسوق</span></a></div>
    </div>
  );
}
