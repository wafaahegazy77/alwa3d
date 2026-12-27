import SiteNav, { type NavVariant } from "./SiteNav";
import SiteFooter from "./SiteFooter";
import ProgressWrap from "./ProgressWrap";
import SiteBehaviors from "./SiteBehaviors";
import { WishlistProvider } from "./WishlistProvider";

/**
 * Page frame matching the supplied HTML:
 * #smooth-wrapper > #smooth-content > nav + <main> + footer, then modals/progress outside
 * (outside the smoother so fixed-position modals keep working).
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
        <div id="smooth-content">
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
