"use client";

import { useEffect } from "react";

type ScrollSmootherInstance = {
  scrollTop?: () => number;
  scrollTo?: (target: Element | string, smooth?: boolean, position?: string) => void;
};

type ScrollTriggerSelf = { scroll: () => number };
type ScrollTriggerInstance = { kill: () => void };
type ScrollTriggerApi = {
  create: (options: {
    start: number;
    end: string;
    onUpdate: (self: ScrollTriggerSelf) => void;
  }) => ScrollTriggerInstance;
};

type WindowWithScrollSmoother = Window & {
  ScrollSmoother?: { get?: () => ScrollSmootherInstance | null };
  ScrollTrigger?: ScrollTriggerApi;
};

/** The bar is shorter once the page has moved, which is when the target is reached. */
const SCROLLED_NAV_HEIGHT = 72;

/**
 * Adds the solid scrolled state, routes the home category link through GSAP, and
 * tells the navigation links when the categories section is the one on screen.
 */
export default function NavScrollBehavior() {
  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>("[data-site-nav] .navbar");
    if (!navbar) return;
    let scrollTrigger: ScrollTriggerInstance | undefined;
    let hashTimer = 0;

    const updateNavbar = (position?: number) => {
      const smoother = (window as WindowWithScrollSmoother).ScrollSmoother?.get?.();
      const scrollTop = position ?? smoother?.scrollTop?.() ?? window.scrollY;
      navbar.classList.toggle("navbar-scrolled", scrollTop > 20);
    };
    const handleScroll = () => updateNavbar();

    const attachScrollTrigger = () => {
      const ScrollTrigger = (window as WindowWithScrollSmoother).ScrollTrigger;
      if (!ScrollTrigger || scrollTrigger) return;

      scrollTrigger = ScrollTrigger.create({
        start: 20,
        end: "max",
        onUpdate: (self) => updateNavbar(self.scroll()),
      });
      updateNavbar();
    };

    const handleCategoriesClick = (event: MouseEvent) => {
      const clicked = event.target;
      if (!(clicked instanceof Element)) return;

      const link = clicked.closest<HTMLAnchorElement>(
        'a[href="#categories"], a[href="/#categories"]',
      );
      if (!link) return;

      const url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname) return;

      const target = document.getElementById("categories");
      if (!target) return;

      event.preventDefault();
      window.history.replaceState(window.history.state, "", "#categories");
      scrollToCategories(true);
    };

    const scrollToCategories = (smooth: boolean) => {
      const target = document.getElementById("categories");
      if (!target) return;
      const smoother = (window as WindowWithScrollSmoother).ScrollSmoother?.get?.();
      if (smoother?.scrollTo) {
        smoother.scrollTo(target, smooth, `top top+=${SCROLLED_NAV_HEIGHT + 16}px`);
      } else {
        target.scrollIntoView({ block: "start" });
      }
    };

    // Arriving from another page with #categories: the browser's own jump happens
    // before the sections have their final height, so it is repeated once ready.
    const handleReady = () => {
      attachScrollTrigger();
      if (window.location.hash !== "#categories") return;
      const jump = () => scrollToCategories(false);
      if (document.readyState === "complete") hashTimer = window.setTimeout(jump, 120);
      else window.addEventListener("load", () => { hashTimer = window.setTimeout(jump, 120); }, { once: true });
    };

    const categories = document.getElementById("categories");
    const spy = categories ? new IntersectionObserver(([entry]) => {
      window.dispatchEvent(new CustomEvent("site:section", { detail: entry.isIntersecting ? "categories" : "" }));
    }, { rootMargin: "-45% 0px -50% 0px" }) : null;
    if (categories) spy?.observe(categories);

    updateNavbar();
    attachScrollTrigger();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("site:behaviors-ready", handleReady);
    document.addEventListener("click", handleCategoriesClick);

    return () => {
      scrollTrigger?.kill();
      spy?.disconnect();
      window.clearTimeout(hashTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("site:behaviors-ready", handleReady);
      document.removeEventListener("click", handleCategoriesClick);
    };
  }, []);

  return null;
}
