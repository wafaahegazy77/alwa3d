import type { ReactNode } from "react";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import type { ApiUserProfile } from "@/lib/api/types";
import { scoped } from "@/lib/utils/cx";
import LogoutButton from "../../account/LogoutButton/LogoutButton";
import styles from "../styles/Profile.module.scss";

const cx = scoped(styles);
const links = [
  { id: "account", href: "/profile", icon: "fa-user", label: "حسابي" },
  { id: "orders", href: "/profile/orders", icon: "fa-box", label: "طلباتي" },
  { id: "addresses", href: "/profile/addresses", icon: "fa-location-dot", label: "عناويني" },
  { id: "wishlist", href: "/profile/wishlist", icon: "fa-heart", label: "المفضلة" },
  { id: "notifications", href: "/profile/notifications", icon: "fa-bell", label: "الإشعارات" },
] as const;

/** Account frame: breadcrumb, sidebar with the current page marked, and the page itself. */
export default function ProfileLayout({ active, profile, unread, children }: {
  active: (typeof links)[number]["id"];
  profile: ApiUserProfile | null;
  unread?: number;
  children: ReactNode;
}) {
  const counts: Partial<Record<(typeof links)[number]["id"], number>> = {
    wishlist: profile?.counters?.wishlist,
    notifications: unread ?? profile?.counters?.unread_notifications,
  };
  const current = links.find((link) => link.id === active)!;
  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={active === "account" ? [{ label: "الملف الشخصي" }] : [{ label: "الملف الشخصي", href: "/profile" }, { label: current.label }]} />
        <section className={cx("profile_sec section bg_light")}>
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-4 col-xl-3">
                <aside data-motion="navigation" className={cx("profile_sidebar")}>
                  <div className={cx("profile_user")}>
                    <div className={cx("profile_avatar")} aria-hidden="true">{profile?.name?.trim().charAt(0) || "م"}</div>
                    <div className={cx("profile_user_info")}>
                      <h2>{profile?.name || "حسابي"}</h2>
                      <p>{profile?.email || ""}</p>
                    </div>
                  </div>
                  <nav className={cx("profile_menu")} aria-label="قائمة الحساب">
                    {links.map(({ id, href, icon, label }) => (
                      <a key={id} href={href} className={cx("profile_menu_link", id === active && "active")} aria-current={id === active ? "page" : undefined}>
                        <i className={`fa-light ${icon}`} aria-hidden="true" />
                        <span>{label}</span>
                        {!!counts[id] && <span className={cx("profile_badge", id === "notifications" && "profile_badge_gold")}>{counts[id]}</span>}
                      </a>
                    ))}
                  </nav>
                  <LogoutButton />
                </aside>
              </div>
              <div className="col-lg-8 col-xl-9">{children}</div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
