import type { Metadata } from "next";
import { getOrders, type OrderTab } from "@/lib/api/server";
import styles from "@/components/orders/styles/Orders.module.scss";
import Pagination from "@/components/shared/ui/Pagination/Pagination";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getSessionToken } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";
import { orderStatus } from "@/lib/utils/order-status.mjs";

const cx = scoped(styles);

export const metadata: Metadata = { title: "طلباتي | الوعد" };

const tabs: Array<{ id: OrderTab; label: string }> = [
  { id: "all", label: "الكل" }, { id: "current", label: "الحالية" },
  { id: "completed", label: "المكتملة" }, { id: "cancelled", label: "الملغاة" },
];

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ tab?: string; page?: string }> }) {
  const query = await searchParams;
  const tab = tabs.find(item => item.id === query.tab)?.id ?? "all";
  const rawPage = Number(query.page || 1);
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const token = await getSessionToken();
  const result = token ? await getOrders(token, tab, page) : null;
  if (!result) return <LoadError title="تعذر تحميل طلباتك" retryHref="/profile/orders" />;

  const href = (nextTab: OrderTab, nextPage = 1) => `/profile/orders?${new URLSearchParams({ tab: nextTab, page: String(nextPage) })}`;
  return <div className={cx("orders_content")}>
    <h1 className="visually-hidden">طلباتي</h1>
    <ul className={cx("nav nav-pills orders_filters")} aria-label="تصفية الطلبات">{tabs.map(item => <li className="nav-item" key={item.id}>
      <a className={`nav-link${tab === item.id ? " active" : ""}`} href={href(item.id)} aria-current={tab === item.id ? "page" : undefined}>{item.label} <span>{result.counts[item.id] ?? 0}</span></a>
    </li>)}</ul>
    <div className={cx("orders_tabs_content")}><div className={cx("orders_list")}>{result.orders.map(order => <article className={cx("order_card")} key={order.id}>
      <header className={cx("order_card_head")}><div className={cx("order_meta")}><h2>طلب <span>{order.number}</span></h2>{order.created_at?.human && <time dateTime={order.created_at.iso}>{order.created_at.human}</time>}</div>
        <span className={cx("order_status", `order_status_${orderStatus(order.status).style}`)}><i className="fa-solid fa-circle"></i> {order.status_label || order.status}</span></header>
      <div className={cx("order_card_body")}><div className={cx("order_products")}><img className={cx("order_product_image")} src={`/images/icons/state_${orderStatus(order.status).image}.png`} alt="" />
        <div className={cx("order_info")}><strong className={cx("order_total")}>{Number(order.total).toFixed(2)} ر.س</strong><p>{order.items_count} منتجات {order.city_name && <>· {order.city_name}</>}</p>
          {order.delivery_eta_label && <p className={cx("order_delivery")}>التوصيل المتوقع خلال {order.delivery_eta_label}</p>}</div></div>
        <a href={`/profile/orders/${order.id}`} className={cx("order_details_btn")}>عرض التفاصيل</a></div>
    </article>)}</div>
      {!result.orders.length && <div className={cx("order_details_panel text-center")}><p>لا توجد طلبات في هذا القسم حاليًا.</p><a href="/products" className={cx("butn primary_border_butn")}>تصفح المنتجات</a></div>}
      <Pagination page={page} last={result.pagination.last_page} label="صفحات الطلبات" href={(next) => href(tab, next)} />
    </div>
  </div>;
}
