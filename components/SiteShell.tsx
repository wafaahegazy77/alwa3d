import SiteNav, { type NavVariant } from "./SiteNav";
import SiteFooter from "./SiteFooter";
import ProgressWrap from "./ProgressWrap";
import SiteBehaviors from "./SiteBehaviors";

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
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <SiteNav variant={nav} />
          {children}
          {footer && <SiteFooter />}
        </div>
      </div>
      <ProgressWrap />
      {outside}
      <SiteBehaviors />
    </>
  );
}
