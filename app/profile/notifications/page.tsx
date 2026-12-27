import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import LogoutButton from "@/components/LogoutButton";
import NotificationsPanel from "@/components/NotificationsPanel";
import { getMyProfile, getNotificationsView } from "@/lib/api/server";

export const metadata: Metadata = { title: "الإشعارات | الوعد" };

export default async function ProfileNotificationsPage() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) redirect("/auth?next=/profile/notifications");
  const [profile, notifications] = await Promise.all([getMyProfile(token), getNotificationsView(token)]);
  if (!notifications.success && notifications.status === 401) redirect("/auth?next=/profile/notifications");
  return <SiteShell nav="solid"><main>
    <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container">
      <div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><a href="/profile" className="mx-3">الملف الشخصي</a><span>/</span><span className="color_secondary">الإشعارات</span></div>
    </div></section>
    <section className="profile_sec auth_sec section bg_light"><div className="container"><div className="row g-4 align-items-start">
      <div className="col-lg-4 col-xl-3"><aside className="profile_sidebar">
        <div className="profile_user"><div className="profile_avatar">{profile?.name?.trim().charAt(0) || "م"}</div><div className="profile_user_info"><h2>{profile?.name || "حسابي"}</h2><p>{profile?.email || ""}</p></div></div>
        <nav className="profile_menu" aria-label="قائمة الحساب">
          <a className="profile_menu_link" href="/profile"><i className="fa-light fa-user"/><span>حسابي</span></a>
          <a className="profile_menu_link" href="/profile/orders"><i className="fa-light fa-box"/><span>طلباتي</span></a>
          <a className="profile_menu_link" href="/profile/addresses"><i className="fa-light fa-location-dot"/><span>عناويني</span></a>
          <a className="profile_menu_link" href="/profile/wishlist"><i className="fa-light fa-heart"/><span>المفضلة</span>{Boolean(profile?.counters?.wishlist) && <span className="profile_badge">{profile?.counters?.wishlist}</span>}</a>
          <a className="profile_menu_link active" href="/profile/notifications"><i className="fa-light fa-bell"/><span>الإشعارات</span>{notifications.success && notifications.unreadCount > 0 && <span className="profile_badge profile_badge_gold">{notifications.unreadCount}</span>}</a>
        </nav><LogoutButton />
      </aside></div>
      <div className="col-lg-8 col-xl-9">
        {notifications.success ? <NotificationsPanel initial={notifications} /> : <div role="alert"><p>{notifications.message}</p><a href="/profile/notifications" className="butn primary_border_butn">إعادة المحاولة</a></div>}
      </div>
    </div></div></section>
  </main></SiteShell>;
}
