import type { Metadata } from "next";
import { cookies } from "next/headers";
import CopyOrderNumber from "@/components/checkout/CopyOrderNumber/CopyOrderNumber";
import styles from "@/components/checkout/styles/OrderConfirmation.module.scss";
import RefreshPending from "@/components/checkout/RefreshPending/RefreshPending";
import { scoped } from "@/lib/utils/cx";
import { orderStatus } from "@/lib/utils/order-status.mjs";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import { getCheckoutStatus, getOrder, productImageUrl, DEFAULT_PRODUCT_IMAGE_URL, type ApiCheckoutOrder } from "@/lib/api/server";

export const metadata: Metadata = { title: "حالة الطلب | الوعد" };

const cx = scoped(styles);

export default async function OrderConfirmedPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const store = await cookies();
  const accessToken = store.get("alwaad_access_token")?.value;
  const paymentToken = store.get("alwaad_checkout_token")?.value;
  const orderId = (await searchParams).order;
  let order: ApiCheckoutOrder | null = null;
  let status = "";
  if (accessToken && orderId && /^\d+$/.test(orderId)) {
    order = await getOrder(accessToken, Number(orderId));
    status = order ? "received" : "";
  } else if (accessToken && paymentToken) {
    const result = await getCheckoutStatus(accessToken, paymentToken);
    status = result?.status || "";
    if (status === "paid") order = result?.order ?? null;
  }

  if (!order) {
    const pending = ["pending", "processing", "initiated"].includes(status);
    const failed = ["failed", "cancelled", "canceled", "expired"].includes(status);
    return <SiteShell nav="solid"><main><section className={cx("order_state_pg section bg_light")}><div className="container text-center">
      <h1>{pending ? "الدفع قيد المعالجة" : failed ? "لم يكتمل الدفع" : "تعذر تأكيد حالة الطلب"}</h1>
      <p>{pending ? "ننتظر تأكيد بوابة الدفع، وستُحدَّث الصفحة تلقائيًا. لا تعد الدفع مرة أخرى." : failed ? "راجع السلة أو طلباتك قبل المحاولة مجددًا." : "سجّل الدخول وراجع طلباتك أو أعد تحميل الصفحة."}</p>
      {pending && <RefreshPending />}<div className="d-flex gap-2 justify-content-center mt-4"><a className="butn primary_border_butn" href="/profile/orders">طلباتي</a> <a className={cx("butn primary_butn")} href="/cart">العودة للسلة</a></div>
    </div></section></main></SiteShell>;
  }

  return <SiteShell nav="solid"><main><section className={cx("order_state_pg section bg_light")}><div className="container"><div className={cx("order_result_content order_result_completed col-lg-10 mx-auto")}>
    <section className={cx("order_result_hero")}><div className={cx("order_result_icon")}><i className="fa-solid fa-check"></i></div><span className={cx("order_result_overline")}>تم استلام الطلب</span><h1>تم استلام طلبك بنجاح!</h1><p>شكرًا لثقتك في الوعد.</p>
      <div className={cx("order_result_number")}><span>رقم الطلب</span><strong dir="ltr">{order.number}</strong><CopyOrderNumber number={order.number} className={cx("order_copy_number")} /></div>
    </section>
    <section data-motion="panel" className={cx("order_result_panel order_result_details")}><div className={cx("order_result_panel_heading")}><span className={cx("order_result_panel_icon")}><i className="fa-light fa-clipboard-list"></i></span><h2>تفاصيل الطلب</h2><span className={cx("order_status", `order_status_${orderStatus(order.status).style}`)}>{order.status_label || order.status}</span></div>
      <div className={cx("row g-3 order_result_details_grid")}>
        {order.created_at?.human && <div className="col-md-6"><div className={cx("order_result_info")}><span className={cx("order_result_info_icon")}><i className="fa-light fa-calendar-days"></i></span><div className={cx("order_result_info_content")}><span className={cx("order_result_label")}>تاريخ الطلب</span><strong>{order.created_at.human}</strong></div></div></div>}
        {order.delivery_eta_label && <div className="col-md-6"><div className={cx("order_result_info")}><span className={cx("order_result_info_icon")}><i className="fa-light fa-clock"></i></span><div className={cx("order_result_info_content")}><span className={cx("order_result_label")}>التوصيل المتوقع</span><strong>{order.delivery_eta_label}</strong></div></div></div>}
        {order.address && <div className="col-12"><div className={cx("order_result_address")}><span className={cx("order_result_info_icon")}><i className="fa-light fa-location-dot"></i></span><div className={cx("order_result_address_content")}><span className={cx("order_result_label")}>عنوان التوصيل</span><strong>{[order.address.label, order.address.city_name, order.address.area_name].filter(Boolean).join("، ")}</strong><p>{order.address.address_line}</p>{order.address.recipient_phone && <a href={`tel:${order.address.recipient_phone}`} dir="ltr">{order.address.recipient_phone}</a>}</div></div></div>}
      </div>
    </section>
    <section data-motion="panel" className={cx("order_result_panel order_result_products")}><div className={cx("order_result_panel_heading")}><span className={cx("order_result_panel_icon")}><i className="fa-light fa-basket-shopping"></i></span><div className={cx("order_result_products_heading")}><h2>ملخص المنتجات</h2></div><span className={cx("order_result_products_count")}>{order.items_count} منتجات</span></div>
      <div className={cx("order_result_products_list")}>{order.items?.map((item, index) => <article className={cx("order_result_product")} key={`${item.product_id}-${index}`}><div className={cx("order_result_product_image")}><img src={productImageUrl(item.image) || DEFAULT_PRODUCT_IMAGE_URL} alt={item.title} /></div><div className={cx("order_result_product_info")}><h3>{item.title}</h3><p>{item.package_title}</p><span className={cx("order_result_product_quantity")}>الكمية: {item.qty}</span></div><div className={cx("order_result_product_price")}><span>إجمالي المنتج</span><strong>{Number(item.line_total).toFixed(2)} ر.س</strong></div></article>)}</div>
      <div className={cx("order_result_totals")}>{order.totals && <><div className={cx("order_result_total_row")}><span>المجموع</span><strong>{Number(order.totals.subtotal).toFixed(2)} ر.س</strong></div><div className={cx("order_result_total_row")}><span>الخصم</span><strong>{Number(order.totals.coupon_discount || 0).toFixed(2)} ر.س</strong></div><div className={cx("order_result_total_row")}><span>رسوم التوصيل</span><strong>{Number(order.totals.delivery_fee || 0).toFixed(2)} ر.س</strong></div></>}
        <div className={cx("order_result_grand_total")}><span>الإجمالي النهائي</span><strong>{Number(order.total).toFixed(2)} <small>ر.س</small></strong></div></div>
    </section>
    <div className={cx("order_result_actions")}><a href={`/profile/orders/${order.id}`} className={cx("butn primary_butn order_result_track")}><i className="fa-light fa-truck-fast"></i> متابعة الطلب</a><a href="/products" className={cx("butn primary_border_butn order_result_continue")}>متابعة التسوق</a></div>
  </div></div></section></main></SiteShell>;
}
