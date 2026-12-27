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

/** Adds the solid scrolled state and routes the home category link through GSAP. */
export default function NavScrollBehavior() {
  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>(".navs-container .navbar");
    if (!navbar) return;
    let scrollTrigger: ScrollTriggerInstance | undefined;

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
      window.dispatchEvent(new Event("site:navigation-hash"));

      const smoother = (window as WindowWithScrollSmoother).ScrollSmoother?.get?.();
      if (smoother?.scrollTo) {
        const offset = Math.ceil(navbar.getBoundingClientRect().bottom) + 16;
        smoother.scrollTo(target, true, `top top+=${offset}px`);
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    updateNavbar();
    attachScrollTrigger();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("site:behaviors-ready", attachScrollTrigger);
    document.addEventListener("click", handleCategoriesClick);

    return () => {
      scrollTrigger?.kill();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("site:behaviors-ready", attachScrollTrigger);
      document.removeEventListener("click", handleCategoriesClick);
    };
  }, []);

  return null;
}
