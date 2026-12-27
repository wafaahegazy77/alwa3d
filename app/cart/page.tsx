import type { Metadata } from "next";
import { cookies } from "next/headers";
import SiteShell from "@/components/SiteShell";
import { GuestCart, PendingGuestCart } from "@/components/GuestCart";
import { DEFAULT_PRODUCT_IMAGE_URL, getCart, productImageUrl } from "@/lib/api/server";

export const metadata: Metadata = { title: "سلة المشتريات | الوعد" };

export default async function CartPage() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return <SiteShell nav="solid"><GuestCart /></SiteShell>;

  const cart = await getCart(token);
  if (!cart) {
    return <SiteShell nav="solid"><main><section className="cart_pg section bg_light pt-5"><div className="container text-center"><h1 className="color_primary">تعذر تحميل السلة</h1><p>تأكد من اتصالك وحاول تحديث الصفحة.</p></div></section></main></SiteShell>;
  }

  const items = cart.items ?? [];
  const totals = cart.totals;
  const threshold = cart.free_delivery?.threshold ?? 0;
  const remaining = cart.free_delivery?.remaining ?? 0;
  const progress = threshold > 0 ? Math.min(100, ((threshold - remaining) / threshold) * 100) : 100;
  const canCheckout = items.length > 0 && (cart.min_order?.is_met ?? true) && items.every(item => item.is_available !== false);

  return (
    <SiteShell nav="solid">
      <main>
        <PendingGuestCart />
        <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container"><div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><span className="mx-3 color_secondary">سلة التسوق</span></div></div></section>
        <section className="cart_pg section bg_light pt-5"><div className="container"><div className="cart_content"><div className="row g-4 cart_layout">
          <div className="col-lg-8"><div className="cart_items_card">
            <div className="cart_items_header mb-4"><h2>منتجات السلة <span data-cart-count="">({totals.units_count} منتجات)</span></h2>
              <button type="button" className="cart_clear_btn" data-cart-action="clear" hidden={items.length === 0}><i className="fa-light fa-trash-can"></i><span>إفراغ السلة</span></button>
            </div>
            {cart.free_delivery?.enabled && <div className="cart_shipping_progress mx-4">
              <div className="cart_shipping_progress_text"><p><span data-shipping-message="">{remaining > 0 ? "باقي" : ""}</span> <strong data-shipping-remaining="">{remaining > 0 ? `${remaining.toFixed(2)} ر.س` : "مبروك! الشحن مجاني"}</strong> <span data-shipping-suffix="">{remaining > 0 ? "على الشحن المجاني" : ""}</span></p></div>
              <div className="progress cart_progress_track" role="progressbar" aria-label="التقدم نحو الشحن المجاني" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}><div className="progress-bar cart_progress_bar" style={{ width: `${progress}%` }}></div></div>
            </div>}
            <div className="cart_items_list" hidden={items.length === 0}>
              {items.map(item => <article className="cart_item" key={item.id ?? `${item.product_id}-${item.package_id}`} data-cart-item-id={item.id ?? ""} data-product-id={item.product_id} data-package-id={item.package_id}>
                <a href={`/products/${item.product_id}`} className="cart_item_image"><img src={productImageUrl(item.image) || DEFAULT_PRODUCT_IMAGE_URL} alt={item.title} /></a>
                <div className="cart_item_info"><span className="cart_item_category">{item.category || ""}</span><h3><a href={`/products/${item.product_id}`}>{item.title}</a></h3><span className="cart_item_size">{item.package_title || ""}</span>
                  <p className="cart_item_unit_price"><strong data-unit-price="">{Number(item.unit_price).toFixed(2)}</strong> <span>ر.س / العبوة</span></p>
                  {item.is_available === false && <span className="cart_item_unavailable">المنتج غير متاح حاليًا</span>}
                </div>
                <div className="cart_item_controls"><div className="cart_quantity" aria-label="الكمية">
                  <button type="button" data-quantity="minus" aria-label={`تقليل كمية ${item.title}`} disabled={item.qty <= 1 || item.is_available === false}><i className="fa-solid fa-minus"></i></button>
                  <input type="number" min="1" max="99" defaultValue={item.qty} inputMode="numeric" aria-label={`كمية ${item.title}`} data-quantity-input="" disabled={item.is_available === false} />
                  <button type="button" data-quantity="plus" aria-label={`زيادة كمية ${item.title}`} disabled={item.is_available === false}><i className="fa-solid fa-plus"></i></button>
                </div><strong className="cart_item_total"><span data-item-total="">{Number(item.line_total).toFixed(2)}</span> <span>ر.س</span></strong>
                  <button type="button" className="cart_remove_btn" data-cart-action="remove" aria-label={`حذف ${item.title}`}><i className="fa-light fa-xmark"></i></button>
                </div>
              </article>)}
            </div>
            <div className="cart_empty_state" hidden={items.length > 0}><span className="cart_empty_icon"><i className="fa-light fa-basket-shopping"></i></span><h3>سلة التسوق فارغة</h3><p>أضيفي المنتجات التي تحتاجينها لمتابعة التسوق.</p><a href="/products" className="butn primary_butn">تصفح المنتجات</a></div>
          </div></div>

          <div className="col-lg-4"><aside className="checkout_summary">
            <div className="checkout_summary_header"><span className="checkout_summary_icon"><i className="fa-light fa-receipt"></i></span><h2>ملخص الطلب</h2></div>
            <form className="checkout_coupon" id="cartCouponForm"><label htmlFor="checkoutCoupon">كود الخصم</label><div className="checkout_coupon_controls"><input type="text" id="checkoutCoupon" className="form-control" placeholder="كود الخصم" defaultValue={cart.coupon?.code || ""} /><button type="submit" className="checkout_coupon_apply">تطبيق</button></div><p className="checkout_coupon_message" hidden></p></form>
            <div className="checkout_summary_rows">
              <div className="checkout_summary_row"><span>المجموع <small data-cart-units="">({totals.units_count} منتجات)</small></span><strong data-cart-subtotal="">{Number(totals.subtotal).toFixed(2)} ر.س</strong></div>
              <div className="checkout_summary_row"><span>الخصم</span><strong data-cart-discount="">{Number(totals.discount).toFixed(2)} ر.س</strong></div>
              <div className="checkout_summary_row"><span>التوصيل</span><strong data-checkout-summary-shipping="">{totals.is_free_delivery ? "مجاني" : `${Number(totals.delivery_fee || 0).toFixed(2)} ر.س`}</strong></div>
            </div>
            <div className="checkout_summary_total"><span>الإجمالي</span><strong><span data-cart-total="">{Number(totals.total).toFixed(2)}</span> <small>ر.س</small></strong></div>
            <p className="cart_min_order_message" id="cartMinOrderMessage" hidden={!cart.min_order || cart.min_order.is_met}>الحد الأدنى للطلب {Number(cart.min_order?.amount || 0).toFixed(2)} ر.س.</p>
            <p className="cart_api_message" id="cartApiMessage" hidden></p>
            <a href="/checkout" className={`checkout_submit_btn${canCheckout ? "" : " disabled"}`} aria-disabled={!canCheckout} data-cart-checkout=""><span>الدفع</span><i className="fa-light fa-arrow-left"></i></a>
          </aside></div>
        </div><div className="cart_bottom_continue"><a href="/products" className="cart_continue_link"><i className="fa-light fa-chevron-right"></i><span>متابعة التسوق</span></a></div></div></div></section>
      </main>
    </SiteShell>
  );
}
