"use client";

import { useEffect, useRef, useState } from "react";
import type { ApiAddress, ApiCheckoutSummary } from "@/lib/api/server";

const price = (value: number | null | undefined) => `${Number(value || 0).toFixed(2)} ر.س`;

export default function Checkout({ addresses, initialSummary, initialAddressId, initialCoupon }: {
  addresses: ApiAddress[];
  initialSummary: ApiCheckoutSummary;
  initialAddressId: number | null;
  initialCoupon: string;
}) {
  const [addressId, setAddressId] = useState(initialAddressId);
  const [paymentId, setPaymentId] = useState<number | null>(initialSummary.payment_methods[0]?.id ?? null);
  const [summary, setSummary] = useState(initialSummary);
  const [coupon, setCoupon] = useState(initialSummary.cart.coupon?.code || (initialSummary.cart.coupon_error ? "" : initialCoupon));
  const [couponInput, setCouponInput] = useState(initialCoupon);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState(initialSummary.cart.coupon_error || "");
  const [couponMessage, setCouponMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [summaryValid, setSummaryValid] = useState(true);
  const pendingRequest = useRef<AbortController | null>(null);
  const submission = useRef<{ fingerprint: string; key: string } | null>(null);

  useEffect(() => () => pendingRequest.current?.abort(), []);

  async function refreshSummary(nextAddress: number | null, nextCoupon: string, applyingCoupon = false) {
    pendingRequest.current?.abort();
    const controller = new AbortController();
    pendingRequest.current = controller;
    setLoading(true);
    setMessage("");
    setCouponMessage("");
    try {
      const query = new URLSearchParams();
      if (nextAddress) query.set("address_id", String(nextAddress));
      if (nextCoupon) query.set("coupon_code", nextCoupon);
      const response = await fetch(`/api/checkout/summary?${query}`, { signal: controller.signal });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || !result.data) throw new Error(result?.message || "تعذر تحديث ملخص الطلب.");
      const next = result.data as ApiCheckoutSummary;
      if (applyingCoupon && (next.cart.coupon_error || (nextCoupon && !next.cart.coupon?.code))) {
        setCouponMessage(next.cart.coupon_error || "كود الخصم غير صالح.");
        return;
      }
      setSummary(next);
      setSummaryValid(true);
      setPaymentId(current => next.payment_methods.some(method => method.id === current) ? current : next.payment_methods[0]?.id ?? null);
      if (applyingCoupon) {
        setCoupon(nextCoupon);
        setCouponMessage(nextCoupon ? "تم تطبيق كود الخصم." : "تم حذف كود الخصم.");
      } else if (next.cart.coupon_error) {
        setCoupon("");
        setCouponMessage(next.cart.coupon_error);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      setSummaryValid(false);
      setMessage(error instanceof Error ? error.message : "تعذر تحديث ملخص الطلب.");
    } finally {
      if (pendingRequest.current === controller) setLoading(false);
    }
  }

  async function placeOrder() {
    if (!addressId || !paymentId || !summary.can_place_order || !summaryValid || loading || submitting) return;
    const payload = { address_id: addressId, payment_method_id: paymentId, coupon_code: coupon || null, note: note.trim() || null };
    const fingerprint = JSON.stringify(payload);
    if (submission.current?.fingerprint !== fingerprint) submission.current = { fingerprint, key: crypto.randomUUID() };
    setSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, idempotency_key: submission.current.key }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || !result.redirect) throw new Error(result?.message || "تعذر إتمام الطلب. راجع حالة طلبك قبل إعادة المحاولة.");
      window.location.assign(result.redirect);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "تعذر إتمام الطلب.");
      setSubmitting(false);
    }
  }

  const selectedAddress = addresses.find(address => address.id === addressId);
  const totals = summary.cart.totals;
  const canSubmit = Boolean(addressId && paymentId && summary.can_place_order && summaryValid && !loading && !submitting && !summary.cart.coupon_error);
  const addressHref = `/profile/addresses?from=checkout${coupon ? `&coupon=${encodeURIComponent(coupon)}` : ""}`;

  return <main>
    <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container"><div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><span className="mx-3 color_secondary">إنهاء الطلب</span></div></div></section>
    <section className="checkout_pg section bg_light pt-5"><div className="container"><div className="checkout_content" data-checkout-managed="true"><div className="row g-4 checkout_layout">
      <div className="col-lg-8"><div className="checkout_main">
        <section className="checkout_panel checkout_addresses_panel">
          <div className="checkout_panel_header"><div className="checkout_section_title"><span className="checkout_section_icon"><i className="fa-light fa-location-dot"></i></span><div><h2>عنوان التوصيل</h2><p>اختر العنوان الذي تريد استلام الطلب عليه.</p></div></div>
            <a className="checkout_add_address" href={addressHref}><i className="fa-light fa-plus"></i> <span>إدارة العناوين</span></a></div>
          {addresses.length ? <div className="row g-3 checkout_addresses_list">{addresses.map(address => <div className="col-md-6" key={address.id}>
            <label className={`checkout_address_option${addressId === address.id ? " active" : ""}`}><input type="radio" name="checkout_address" value={address.id} checked={addressId === address.id} disabled={submitting} onChange={() => { setAddressId(address.id); refreshSummary(address.id, coupon); }} />
              <span className="checkout_address_radio"></span><span className="checkout_address_content"><span className="checkout_address_heading"><strong>{address.label}</strong>{address.is_default && <span className="checkout_default_badge">الافتراضي</span>}</span>
                <span className="checkout_address_line">{address.city.title}، {address.area.title}</span><span className="checkout_address_line">{address.address}</span>
                {address.recipient_phone && <span className="checkout_address_line">جوال المستلم: <b dir="ltr">{address.recipient_phone}</b></span>}
              </span></label></div>)}</div> : <p>أضف عنوان توصيل للمتابعة. <a href={addressHref}>إضافة عنوان</a></p>}
        </section>
        {selectedAddress && <section className="checkout_panel checkout_delivery_panel">
          <div className="checkout_delivery_item"><span className="checkout_delivery_icon"><i className="fa-light fa-truck"></i></span><div><span className="checkout_info_label">التوصيل إلى</span><strong>{selectedAddress.city.title}، {selectedAddress.area.title}</strong></div></div>
          <div className="checkout_delivery_item"><span className="checkout_delivery_icon"><i className="fa-light fa-wallet"></i></span><div><span className="checkout_info_label">رسوم التوصيل</span><strong>{totals.is_free_delivery ? "مجاني" : price(totals.delivery_fee)}</strong></div></div>
          {selectedAddress.delivery_eta_label && <div className="checkout_delivery_item"><span className="checkout_delivery_icon"><i className="fa-light fa-clock"></i></span><div><span className="checkout_info_label">مدة التوصيل المتوقعة</span><strong>{selectedAddress.delivery_eta_label}</strong></div></div>}
        </section>}
        <section className="checkout_panel checkout_payment_panel"><div className="checkout_panel_header"><div className="checkout_section_title"><span className="checkout_section_icon"><i className="fa-light fa-credit-card"></i></span><div><h2>طريقة الدفع</h2><p>اختر طريقة الدفع المناسبة.</p></div></div></div>
          <div className="row g-3 checkout_payment_methods">{summary.payment_methods.map(method => <div className="col-md-4 col-12" key={method.id}><label className={`checkout_payment_option${paymentId === method.id ? " active" : ""}`}>
            <input type="radio" name="checkout_payment" value={method.id} checked={paymentId === method.id} disabled={submitting} onChange={() => setPaymentId(method.id)} />
            <span className="checkout_payment_radio"></span><span className="checkout_payment_content"><strong>{method.title}</strong>{method.description && <span>{method.description}</span>}</span><span className="checkout_payment_brand"><i className="fa-light fa-credit-card"></i></span>
          </label></div>)}</div>
          {!summary.payment_methods.length && <p>لا توجد طرق دفع متاحة حاليًا.</p>}
          <p className="checkout_payment_note"><i className="fa-light fa-lock"></i> تتم معالجة الدفع من خلال بوابة الدفع المعتمدة.</p>
        </section>
        <section className="checkout_panel checkout_products_panel"><div className="checkout_panel_header"><div className="checkout_section_title"><span className="checkout_section_icon"><i className="fa-light fa-basket-shopping"></i></span><div><h2>مراجعة المنتجات</h2><p>{totals.units_count} منتجات في طلبك</p></div></div><a href="/cart" className="checkout_edit_cart">تعديل السلة</a></div>
          <div className="checkout_products_list">{summary.cart.items.map(item => <article className="checkout_product" key={item.id ?? `${item.product_id}-${item.package_id}`}>
            <div className="checkout_product_image"><img src={item.image?.original || "/images/prod-default.png"} alt={item.title} /></div><div className="checkout_product_info"><h3>{item.title}</h3><p>{item.package_title} <span>×</span> {item.qty}</p></div><strong className="checkout_product_price">{price(item.line_total)}</strong>
          </article>)}</div>
          {!summary.cart.items.length && <p>سلتك فارغة. <a href="/products">تصفح المنتجات</a></p>}
          <div className="checkout_order_notes"><label htmlFor="checkoutOrderNotes">ملاحظات على الطلب <span>(اختياري)</span></label><textarea id="checkoutOrderNotes" className="form-control" rows={3} value={note} onChange={event => setNote(event.target.value)} disabled={submitting} placeholder="مثال: الاتصال قبل التوصيل" /></div>
        </section>
      </div></div>
      <div className="col-lg-4"><aside className="checkout_summary"><div className="checkout_summary_header"><span className="checkout_summary_icon"><i className="fa-light fa-receipt"></i></span><h2>ملخص الطلب</h2></div>
        <form className="checkout_coupon" onSubmit={event => { event.preventDefault(); refreshSummary(addressId, couponInput.trim(), true); }}><label htmlFor="checkoutCoupon">كود الخصم</label><div className="checkout_coupon_controls"><input id="checkoutCoupon" className="form-control" value={couponInput} onChange={event => setCouponInput(event.target.value)} placeholder="كود الخصم" /><button type="submit" className="checkout_coupon_apply" disabled={loading || submitting}>تطبيق</button></div>{couponMessage && <p role="status">{couponMessage}</p>}</form>
        <div className="checkout_summary_rows"><div className="checkout_summary_row"><span>المجموع <small>({totals.units_count} منتجات)</small></span><strong>{price(totals.subtotal)}</strong></div><div className="checkout_summary_row"><span>الخصم</span><strong>{price(totals.discount)}</strong></div><div className="checkout_summary_row"><span>التوصيل</span><strong>{totals.is_free_delivery ? "مجاني" : price(totals.delivery_fee)}</strong></div></div>
        <div className="checkout_summary_total"><span>الإجمالي</span><strong>{Number(totals.total).toFixed(2)} <small>ر.س</small></strong></div>
        {summary.blockers?.map((blocker, index) => <p key={index} role="status">{blocker}</p>)}
        {message && <p role="alert" className="is_error">{message} {!summaryValid && <button type="button" onClick={() => refreshSummary(addressId, coupon)}>إعادة المحاولة</button>}</p>}
        <button type="button" className="checkout_submit_btn" disabled={!canSubmit} onClick={placeOrder}>{submitting ? "جارٍ إتمام الطلب…" : loading ? "جارٍ تحديث الملخص…" : "إتمام الطلب"} <i className="fa-light fa-arrow-left"></i></button>
        <p className="checkout_terms_note">بالضغط على إتمام الطلب، سيتم تحويلك لبوابة الدفع عند الحاجة.</p>
      </aside></div>
    </div></div></div></section>
  </main>;
}
