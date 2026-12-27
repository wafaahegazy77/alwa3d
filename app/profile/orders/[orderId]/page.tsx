import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import CancelOrder from "@/components/CancelOrder";
import { DEFAULT_PRODUCT_IMAGE_URL, getOrder, productImageUrl } from "@/lib/api/server";
import { orderStatus } from "@/lib/order-status";

export const metadata: Metadata = { title: "تفاصيل الطلب | الوعد" };

export default async function OrderDetailsPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  if (!/^\d+$/.test(orderId) || Number(orderId) < 1) notFound();
  const token = (await cookies()).get("alwaad_access_token")?.value;
  const order = token ? await getOrder(token, Number(orderId)) : null;
  if (!order) return <div className="orders_details_content"><a className="order_back_link" href="/profile/orders">العودة لطلباتي</a><section className="order_details_panel"><h2>تعذر تحميل الطلب</h2><p>قد يكون الطلب غير متاح أو تعذر الاتصال بالخادم.</p></section></div>;
  const state = orderStatus(order.status);
  const currentStep = order.timeline?.findLastIndex(step => Boolean(step.reached_at)) ?? -1;
  const price = (value: number) => `${Number(value || 0).toFixed(2)} ر.س`;

  return <div className={`orders_details_content order_state_${order.status}`}>
    <div className="order_details_topbar"><a href="/profile/orders" className="order_back_link"><i className="fa-light fa-chevron-right"></i><span>العودة لطلباتي</span></a></div>
    <section className="order_tracking_card"><div className="order_details_heading"><div><h1>طلب <span>{order.number}</span></h1><span className={`order_status order_status_${state.style}`}><i className="fa-solid fa-circle"></i> {order.status_label || order.status}</span>
      {order.created_at?.human && <p>تاريخ الطلب <time dateTime={order.created_at.iso}>{order.created_at.human} {order.created_at.time}</time></p>}</div>
      {order.can_cancel && <CancelOrder orderId={order.id} number={order.number} />}</div>
      {!!order.timeline?.length && <div className={`order_timeline order_timeline_${order.status}`} aria-label="حالة الطلب">{order.timeline.map((step, index) => <div key={step.status} className={`order_timeline_step${index === currentStep ? " active" : index < currentStep ? " completed" : ""}`}>
        <span className="order_timeline_icon"><i className={`fa-light ${orderStatus(step.status).icon}`}></i></span><strong>{step.label}</strong>
        {step.reached_at?.human ? <time dateTime={step.reached_at.iso}>{step.reached_at.human}</time> : <span>—</span>}
      </div>)}</div>}
      {order.status !== "cancelled" && order.delivery_eta_label && <div className="order_delivery_notice"><i className="fa-light fa-clock"></i><p>التوصيل المتوقع خلال <strong>{order.delivery_eta_label}</strong>{order.city_name && <> إلى {order.city_name}</>}.</p></div>}
      {order.cancellation && <div className="order_delivery_notice"><i className="fa-light fa-circle-info"></i><div>{order.cancellation.reason && <p>سبب الإلغاء: {order.cancellation.reason}</p>}{order.cancellation.refund_note && <p>{order.cancellation.refund_note}</p>}</div></div>}
    </section>
    <section className="order_details_panel order_products_panel"><h2>المنتجات <span>({order.items_count})</span></h2><div className="order_details_products_list">{order.items.map((item, index) => <article className="order_details_product" key={`${item.product_id}-${index}`}>
      <img src={productImageUrl(item.image) || DEFAULT_PRODUCT_IMAGE_URL} alt={item.title} className="order_details_product_image" /><div className="order_details_product_info"><h3><a href={`/products/${item.product_id}`}>{item.title}</a></h3><p>{item.package_title} · {price(item.unit_price)} × {item.qty}</p></div><strong className="order_details_product_price">{price(item.line_total)}</strong>
    </article>)}</div></section>
    <div className="order_details_bottom_grid"><section className="order_details_panel order_address_panel"><h2>عنوان التوصيل</h2>{order.address ? <><span className="order_panel_label">عنوان التوصيل</span><h3>{[order.address.label, order.address.city_name, order.address.area_name].filter(Boolean).join("، ")}</h3><p>{order.address.address_line}</p>
      {order.address.recipient_phone && <div className="order_recipient"><span>جوال المستلم</span><a href={`tel:${order.address.recipient_phone}`} dir="ltr">{order.address.recipient_phone}</a></div>}</> : <p>لا توجد بيانات عنوان متاحة.</p>}</section>
      <section className="order_details_panel order_summary_panel"><h2>ملخص المبلغ</h2>{order.totals && <><div className="order_summary_row"><span>المجموع</span><strong>{price(order.totals.subtotal)}</strong></div><div className="order_summary_row"><span>الخصم</span><strong>{price(order.totals.coupon_discount)}</strong></div><div className="order_summary_row"><span>التوصيل</span><strong>{price(order.totals.delivery_fee)}</strong></div></>}
        <div className="order_summary_total"><span>الإجمالي</span><strong>{price(order.total)}</strong></div>{order.payment_method?.title && <p>طريقة الدفع: {order.payment_method.title}</p>}
      </section></div>
    {order.customer_note && <section className="order_details_panel"><h2>ملاحظات الطلب</h2><p>{order.customer_note}</p></section>}
  </div>;
}
