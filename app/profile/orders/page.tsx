import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getOrders, type OrderTab } from "@/lib/api/server";
import { orderStatus } from "@/lib/order-status";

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
  const token = (await cookies()).get("alwaad_access_token")?.value;
  const result = token ? await getOrders(token, tab, page) : null;
  if (!result) return <div className="orders_content"><h2>تعذر تحميل طلباتك</h2><a href="/profile/orders">إعادة المحاولة</a></div>;

  const href = (nextTab: OrderTab, nextPage = 1) => `/profile/orders?${new URLSearchParams({ tab: nextTab, page: String(nextPage) })}`;
  return <div className="orders_content">
    <ul className="nav nav-pills orders_filters" aria-label="تصفية الطلبات">{tabs.map(item => <li className="nav-item" key={item.id}>
      <a className={`nav-link${tab === item.id ? " active" : ""}`} href={href(item.id)} aria-current={tab === item.id ? "page" : undefined}>{item.label} <span>{result.counts[item.id] ?? 0}</span></a>
    </li>)}</ul>
    <div className="orders_tabs_content"><div className="orders_list">{result.orders.map(order => <article className="order_card" key={order.id}>
      <header className="order_card_head"><div className="order_meta"><h2>طلب <span>{order.number}</span></h2>{order.created_at?.human && <time dateTime={order.created_at.iso}>{order.created_at.human}</time>}</div>
        <span className={`order_status order_status_${orderStatus(order.status).style}`}><i className="fa-solid fa-circle"></i> {order.status_label || order.status}</span></header>
      <div className="order_card_body"><div className="order_products"><img className="order_product_image" src={`/images/icons/state_${orderStatus(order.status).image}.png`} alt="" />
        <div className="order_info"><strong className="order_total">{Number(order.total).toFixed(2)} ر.س</strong><p>{order.items_count} منتجات {order.city_name && <>· {order.city_name}</>}</p>
          {order.delivery_eta_label && <p className="order_delivery">التوصيل المتوقع خلال {order.delivery_eta_label}</p>}</div></div>
        <a href={`/profile/orders/${order.id}`} className="order_details_btn">عرض التفاصيل</a></div>
    </article>)}</div>
      {!result.orders.length && <div className="order_details_panel text-center"><p>لا توجد طلبات في هذا القسم حاليًا.</p><a href="/products" className="butn primary_border_butn">تصفح المنتجات</a></div>}
      {result.pagination.last_page > 1 && <nav className="d-flex justify-content-center gap-3 mt-4" aria-label="صفحات الطلبات">
        {page > 1 && <a href={href(tab, page - 1)}>السابق</a>}<span>{page} / {result.pagination.last_page}</span>
        {result.pagination.has_more_pages && <a href={href(tab, page + 1)}>التالي</a>}
      </nav>}
    </div>
  </div>;
}
