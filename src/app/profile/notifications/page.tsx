import type { Metadata } from "next";
import { redirect } from "next/navigation";
import NotificationsPanel from "@/components/profile/notifications/NotificationsPanel/NotificationsPanel";
import ProfileLayout from "@/components/profile/layout/ProfileLayout/ProfileLayout";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getMyProfile, getNotificationsView } from "@/lib/api/server";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "الإشعارات | الوعد" };

export default async function ProfileNotificationsPage() {
  const token = await requireSession("/profile/notifications");
  const [profile, notifications] = await Promise.all([getMyProfile(token), getNotificationsView(token)]);
  if (!notifications.success && notifications.status === 401) redirect("/auth?next=/profile/notifications");
  return (
    <ProfileLayout active="notifications" profile={profile} unread={notifications.success ? notifications.unreadCount : undefined}>
      <h1 className="visually-hidden">الإشعارات</h1>
      {notifications.success ? <NotificationsPanel initial={notifications} />
        : <LoadError title="تعذر تحميل الإشعارات" retryHref="/profile/notifications" />}
    </ProfileLayout>
  );
}
