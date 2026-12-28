"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ApiNotification, NotificationFilter, NotificationPagination } from "@/lib/api/server";
import { errorText, goToLogin, requestJson, RequestError } from "@/lib/services/request";
import { scoped } from "@/lib/utils/cx";
import styles from "../styles/Notifications.module.scss";

const cx = scoped(styles);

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
  async function request<R>(url: string, method = "GET") {
    try { return await requestJson<unknown, R>(url, { method, fallback: "تعذر تحديث الإشعارات." }); }
    catch (reason) {
      if (reason instanceof RequestError && reason.status === 401) goToLogin("/profile/notifications");
      throw reason;
    }
  }
  async function load(nextFilter: NotificationFilter, page: number, append = false) {
    const result = await request<View>(`/api/notifications?filter=${nextFilter}&page=${page}`);
    setView(previous => ({ ...result, data: append ? [...previous.data, ...result.data.filter(item => !previous.data.some(old => old.id === item.id))] : result.data }));
    setFilter(nextFilter);
    if (nextFilter === "all") setAllCount(result.pagination.total);
  }
  async function changeFilter(nextFilter: NotificationFilter, page = 1, append = false) {
    if (!begin()) return;
    try { await load(nextFilter, page, append); }
    catch (err) { setError(errorText(err, "تعذر تحميل الإشعارات.")); }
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
    } catch (err) { setError(errorText(err, "تعذر تحديث الإشعارات.")); }
    finally { finish(); }
  }

  return <div className={cx("notifications_content")}>
    <div className={cx("notifications_header")}>
      <div className={cx("notifications_toolbar")}><div className={cx("notifications_filters")} role="group" aria-label="تصفية الإشعارات">
        {([['all', 'الكل', allCount], ['unread', 'غير المقروءة', view.unreadCount]] as const).map(([value, label, count]) =>
          <button type="button" key={value} disabled={busy} className={cx("notifications_filter", filter === value && "active")} aria-pressed={filter === value} onClick={() => void changeFilter(value)}>
            <span>{label}</span><span className={cx("notifications_filter_count")}>{count}</span>
          </button>)}
      </div></div>
      <button type="button" className={cx("notifications_mark_all")} disabled={busy || !view.unreadCount} onClick={() => void mark()}>
        <i className="fa-light fa-check-double"/><span>تحديد الكل كمقروء</span>
      </button>
    </div>
    {error && <p className="text-danger" role="alert">{error}</p>}
    {view.data.length ? <div className={cx("notifications_list")} aria-live="polite">
      {view.data.map(item => {
        const [iconClass, icon] = iconFor(item.type || "");
        const href = item.link_type === "order" && Number.isSafeInteger(item.link_id) && Number(item.link_id) > 0 ? `/profile/orders/${item.link_id}` : null;
        return <article data-motion="row" key={item.id} className={cx("notification_item", !item.is_read && "unread")}>
          {!item.is_read && <span className={cx("notification_unread_dot")} aria-label="غير مقروء"/>}
          <div className={cx("notification_icon", iconClass)}><i className={`fa-light ${icon}`}/></div>
          <div className={cx("notification_info")}><h2>{item.title}</h2>{item.body && item.body !== item.title && <p>{item.body}</p>}
            {item.created_at && <time dateTime={item.created_at}>{item.created_at_label || item.created_at.slice(0, 10)}</time>}
            {href && <a className={cx("notification_action")} href={href} onClick={event => { if (!item.is_read) { event.preventDefault(); void mark(item.id, href); } }}>عرض الطلب <i className="fa-light fa-arrow-left"/></a>}
            {!item.is_read && <button type="button" className={cx("notification_action")} disabled={busy} onClick={() => void mark(item.id)}>تحديد كمقروء</button>}
          </div>
        </article>;
      })}
    </div> : <div className={cx("notifications_empty")}><span className={cx("notifications_empty_icon")}><i className="fa-light fa-bell-slash"/></span><h2>لا توجد إشعارات</h2><p>لا توجد إشعارات ضمن هذا التصنيف حاليًا.</p></div>}
    {view.pagination.has_more_pages && <div className={cx("notifications_load_more_wrap")}><button type="button" className={cx("notifications_load_more")} disabled={busy} onClick={() => void changeFilter(filter, view.pagination.current_page + 1, true)}>{busy ? "جارٍ التحميل…" : "عرض المزيد"}</button></div>}
  </div>;
}
