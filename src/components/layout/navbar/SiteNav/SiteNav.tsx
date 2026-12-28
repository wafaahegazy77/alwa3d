import { getCart, getPages, getSettings, productImageUrl } from "@/lib/api/server";
import NavScrollBehavior from "../NavScrollBehavior/NavScrollBehavior";
import CartCount from "@/components/cart/CartCount/CartCount";
import { getSessionToken } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";
import NavMenu from "../NavMenu/NavMenu";
import styles from "./SiteNav.module.scss";
import SiteNavLink from "../SiteNavLink/SiteNavLink";

const cx = scoped(styles);

const NAV_CLASS = {
  home: 'navbar navbar-expand-lg navbar-light',
  solid: 'navbar navbar-expand-lg navbar-light bg_primary position-relative top-0',
} as const;

export type NavVariant = keyof typeof NAV_CLASS;

/** Header navigation, ported 1:1 from the supplied HTML (.navs-container). */
export default async function SiteNav({ variant = "solid" }: { variant?: NavVariant }) {
  const navClass = NAV_CLASS[variant];
  const [token, settings, pages] = await Promise.all([getSessionToken(), getSettings(), getPages()]);
  const cart = token ? await getCart(token) : null;
  const logo = productImageUrl(settings?.website_logo) || "/images/logo.svg";
  const aboutLabel = pages?.find((page) => page.key === "about")?.name || "من نحن";
  return (
    <div className={cx("navs-container", `navs-container--${variant}`)} data-site-nav="">
      <NavScrollBehavior />
      <nav className={navClass}>
        <div className="container">
          <a className="navbar-brand" href="/" aria-label="الصفحة الرئيسية">
            <img src={logo} className="logo" alt={settings?.website_name || "الوعد"} />
          </a>
          <NavMenu>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item"><SiteNavLink href="/">الرئيسية</SiteNavLink></li>
              <li className="nav-item"><SiteNavLink href="/#categories">التصنيفات</SiteNavLink></li>
              <li className="nav-item"><SiteNavLink href="/products">المنتجات</SiteNavLink></li>
              <li className="nav-item"><SiteNavLink href="/about">{aboutLabel}</SiteNavLink></li>
              <li className="nav-item"><SiteNavLink href="/contact">تواصل معنا</SiteNavLink></li>
            </ul>
            <div className={cx("nav_end d-flex align-items-center gap-3")}>
              <a href={token ? "/profile" : "/auth"} className={cx("butn sm_butn white_butn_op5 user_butn")} aria-label={token ? "حسابي" : "تسجيل الدخول"}>
                <img src="/images/icons/user.svg" className="icon filter_white icon-24" alt="" />
              </a>
              <a href="/cart" className={cx("butn white_border_butn cart_butn th-50 radius-50")} aria-label="سلة التسوق">
                <img src="/images/icons/cart.svg" className="icon filter_white icon-24" alt="" />
                <CartCount className={cx("num")} initial={token ? cart?.totals?.items_count ?? 0 : undefined} />
              </a>
            </div>
          </NavMenu>
        </div>
      </nav>
    </div>
  );
}
