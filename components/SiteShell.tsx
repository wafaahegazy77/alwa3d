import SiteNav, { type NavVariant } from "./SiteNav";
import SiteFooter from "./SiteFooter";
import ProgressWrap from "./ProgressWrap";
import SiteBehaviors from "./SiteBehaviors";
import { WishlistProvider } from "./WishlistProvider";

/**
 * Page frame matching the supplied HTML:
 * The fixed navigation and modals sit outside the scroll smoother.
 * Solid navigation reserves space inside the scrolling content.
 */
export default function SiteShell({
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
  return (
    <WishlistProvider>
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
    </WishlistProvider>
  );
}
