import type { Metadata } from "next";
import { PasswordForm } from "@/components/profile/account/PasswordForm/PasswordForm";
import { PersonalInfoForm } from "@/components/profile/account/PersonalInfoForm/PersonalInfoForm";
import ProfileLayout from "@/components/profile/layout/ProfileLayout/ProfileLayout";
import styles from "@/components/profile/layout/styles/Profile.module.scss";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import Odometer from "@/components/shared/ui/Odometer/Odometer";
import { getMyProfile } from "@/lib/api/server";
import { requireSession } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";

export const metadata: Metadata = { title: "حسابي | الوعد" };

const cx = scoped(styles);

export default async function ProfilePage() {
  const profile = await getMyProfile(await requireSession("/profile"));
  if (!profile) return <ProfileLayout active="account" profile={null}><LoadError title="تعذر تحميل بيانات حسابك" retryHref="/profile" /></ProfileLayout>;

  const stats = [
    { href: "/profile/orders?tab=current", icon: "fa-truck", value: profile.counters?.current_orders, label: "طلبات حالية" },
    { href: "/profile/orders?tab=completed", icon: "fa-check", value: profile.counters?.completed_orders, label: "طلبات مكتملة" },
    { href: "/profile/wishlist", icon: "fa-heart", value: profile.counters?.wishlist, label: "في المفضلة" },
  ];
  return (
    <ProfileLayout active="account" profile={profile}>
      <div className={cx("profile_main")}>
        <div data-motion="panel" className={cx("profile_welcome")}>
          <div><h1>أهلًا {profile.name}</h1><p>من هنا يمكنك متابعة طلباتك وتعديل بياناتك وعناوينك.</p></div>
          <a href="/products" className={cx("profile_shop_btn")}>تسوق الآن</a>
        </div>
        <div className={cx("profile_stats")}>
          {stats.map(({ href, icon, value, label }) => (
            <a data-motion="metric" href={href} className={cx("profile_stat_card")} key={label}>
              <span data-motion-part="icon" className={cx("profile_stat_icon")}><i className={`fa-light ${icon}`} aria-hidden="true" /></span>
              <span className={cx("profile_stat_info")}><strong><Odometer value={String(value ?? 0)} /></strong><span>{label}</span></span>
            </a>
          ))}
        </div>
        <PersonalInfoForm profile={profile} />
        <PasswordForm />
      </div>
    </ProfileLayout>
  );
}
