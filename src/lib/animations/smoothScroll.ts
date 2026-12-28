import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./gsap";

/** Creates the page's single smooth scroller. Native scrolling is kept with reduced motion. */
export function startSmoothScroll() {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
  // The header, dialogs and scroll-to-top button reach the scroller through window,
  // so pages that do not animate never have to download it.
  Object.assign(window, { ScrollTrigger, ScrollSmoother });
  if (!prefersReducedMotion() && !ScrollSmoother.get()) {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper", content: "#smooth-content",
      smooth: 1.2, effects: true, normalizeScroll: true, ignoreMobileResize: true,
    });
  }
  return () => ScrollSmoother.get()?.kill();
}
