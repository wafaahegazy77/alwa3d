"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ApiNotification, NotificationFilter, NotificationPagination } from "@/lib/api/server";

type View = { data: ApiNotification[]; unreadCount: number; pagination: NotificationPagination };

function iconFor(type: string) {
  if (type.includes("delivered")) return ["notification_icon_delivered", "fa-check"];
  if (type.includes("shipped")) return ["notification_icon_shipped", "fa-truck-fast"];
  if (type.startsWith("order")) return ["notification_icon_order", "fa-box"];
  return ["notification_icon_offer", "fa-bell"];
}

export default function NotificationsPanel({ initial }: { initial: View }) {
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const [allCount, setAllCount] = useState(initial.pagination.total);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  const [error, setError] = useState("");

  function begin() {
    if (locked.current) return false;
    locked.current = true;
    setBusy(true);
    setError("");
    return true;
  }
  function finish() { locked.current = false; setBusy(false); }
  async function request(url: string, method = "GET") {
    const response = await fetch(url, { method, cache: "no-store" });
    if (response.status === 401) {
      window.location.assign(`/auth?next=${encodeURIComponent("/profile/notifications")}`);
      throw new Error("سجّل الدخول مجددًا.");
    }
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر تحديث الإشعارات.");
    return result;
  }
  async function load(nextFilter: NotificationFilter, page: number, append = false) {
    const result = await request(`/api/notifications?filter=${nextFilter}&page=${page}`) as View;
    setView(previous => ({ ...result, data: append ? [...previous.data, ...result.data.filter(item => !previous.data.some(old => old.id === item.id))] : result.data }));
    setFilter(nextFilter);
    if (nextFilter === "all") setAllCount(result.pagination.total);
  }
  async function changeFilter(nextFilter: NotificationFilter, page = 1, append = false) {
    if (!begin()) return;
    try { await load(nextFilter, page, append); }
    catch (err) { setError(err instanceof Error ? err.message : "تعذر تحميل الإشعارات."); }
    finally { finish(); }
  }
  async function mark(id?: number, href?: string) {
    if (!begin()) return;
    try {
      await request(id ? `/api/notifications/${id}/read` : "/api/notifications/read-all", "POST");
      setView(previous => ({ ...previous,
        unreadCount: id ? Math.max(0, previous.unreadCount - 1) : 0,
        data: previous.data.map(item => !id || item.id === id ? { ...item, is_read: true } : item)
          .filter(item => filter === "all" || !item.is_read),
      }));
      if (href) { window.location.assign(href); return; }
      router.refresh();
      await load(filter, 1);
    } catch (err) { setError(err instanceof Error ? err.message : "تعذر تحديث الإشعارات."); }
    finally { finish(); }
  }

  return <div className="notifications_content" data-react-notifications="">
    <div className="notifications_header">
      <div className="notifications_toolbar"><div className="notifications_filters" role="group" aria-label="تصفية الإشعارات">
        {([['all', 'الكل', allCount], ['unread', 'غير المقروءة', view.unreadCount]] as const).map(([value, label, count]) =>
          <button type="button" key={value} disabled={busy} className={`notifications_filter${filter === value ? " active" : ""}`} aria-pressed={filter === value} onClick={() => void changeFilter(value)}>
            <span>{label}</span><span className="notifications_filter_count">{count}</span>
          </button>)}
      </div></div>
      <button type="button" className="notifications_mark_all" disabled={busy || !view.unreadCount} onClick={() => void mark()}>
        <i className="fa-light fa-check-double"/><span>تحديد الكل كمقروء</span>
      </button>
    </div>
    {error && <p className="is_error" role="alert">{error}</p>}
    {view.data.length ? <div className="notifications_list" aria-live="polite">
      {view.data.map(item => {
        const [iconClass, icon] = iconFor(item.type || "");
        const href = item.link_type === "order" && Number.isSafeInteger(item.link_id) && Number(item.link_id) > 0 ? `/profile/orders/${item.link_id}` : null;
        return <article key={item.id} className={`notification_item${item.is_read ? "" : " unread"}`}>
          {!item.is_read && <span className="notification_unread_dot" aria-label="غير مقروء"/>}
          <div className={`notification_icon ${iconClass}`}><i className={`fa-light ${icon}`}/></div>
          <div className="notification_info"><h2>{item.title}</h2>{item.body && item.body !== item.title && <p>{item.body}</p>}
            {item.created_at && <time dateTime={item.created_at}>{item.created_at_label || item.created_at.slice(0, 10)}</time>}
            {href && <a className="notification_action" href={href} onClick={event => { if (!item.is_read) { event.preventDefault(); void mark(item.id, href); } }}>عرض الطلب <i className="fa-light fa-arrow-left"/></a>}
            {!item.is_read && <button type="button" className="notification_action" disabled={busy} onClick={() => void mark(item.id)}>تحديد كمقروء</button>}
          </div>
        </article>;
      })}
    </div> : <div className="notifications_empty"><span className="notifications_empty_icon"><i className="fa-light fa-bell-slash"/></span><h2>لا توجد إشعارات</h2><p>لا توجد إشعارات ضمن هذا التصنيف حاليًا.</p></div>}
    {view.pagination.has_more_pages && <div className="notifications_load_more_wrap"><button type="button" className="notifications_load_more" disabled={busy} onClick={() => void changeFilter(filter, view.pagination.current_page + 1, true)}>{busy ? "جارٍ التحميل…" : "عرض المزيد"}</button></div>}
  </div>;
}
