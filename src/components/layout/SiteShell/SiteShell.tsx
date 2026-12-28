import SiteNav, { type NavVariant } from "@/components/layout/navbar/SiteNav/SiteNav";
import ApiConfigNotice from "../ApiConfigNotice/ApiConfigNotice";
import SiteFooter from "../footer/SiteFooter/SiteFooter";
import ProgressWrap from "../ProgressWrap/ProgressWrap";
import { getSessionToken } from "@/lib/session";
import SiteBehaviors from "../SiteBehaviors/SiteBehaviors";
import InternalPageMotion from "../../shared/motion/InternalPageMotion/InternalPageMotion";
import { WishlistProvider } from "@/components/products/WishlistProvider/WishlistProvider";

/**
 * Page frame matching the supplied HTML:
 * The fixed navigation and modals sit outside the scroll smoother.
 * Solid navigation reserves space inside the scrolling content.
 */
export default async function SiteShell({
  nav = "solid",
  children,
  outside,
  footer = true,
}: {
  footer?: boolean;
  nav?: NavVariant;
  children: React.ReactNode;
  outside?: React.ReactNode;
}) {
  const loggedIn = !!(await getSessionToken());
  return (
    <WishlistProvider loggedIn={loggedIn}>
      <ApiConfigNotice />
      <SiteNav variant={nav} />
      <div id="smooth-wrapper">
        <div id="smooth-content" className={nav === "solid" ? "site-content--solid" : undefined}>
          {children}
          {footer && <SiteFooter />}
        </div>
      </div>
      <ProgressWrap />
      {outside}
      <SiteBehaviors />
      {nav !== "home" && <InternalPageMotion />}
    </WishlistProvider>
  );
}
