"use client";

import { useEffect } from "react";

type ScrollSmootherInstance = {
  scrollTop?: () => number;
  scrollTo?: (target: Element | string, smooth?: boolean, position?: string) => void;
};

type WindowWithScrollSmoother = Window & {
  ScrollSmoother?: { get?: () => ScrollSmootherInstance | null };
};

/** Adds the solid scrolled state and routes the home category link through GSAP. */
export default function NavScrollBehavior() {
  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>(".navs-container .navbar");
    if (!navbar) return;

    const updateNavbar = () => {
      const smoother = (window as WindowWithScrollSmoother).ScrollSmoother?.get?.();
      const scrollTop = smoother?.scrollTop?.() ?? window.scrollY;
      navbar.classList.toggle("navbar-scrolled", scrollTop > 20);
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

      const smoother = (window as WindowWithScrollSmoother).ScrollSmoother?.get?.();
      if (smoother?.scrollTo) {
        smoother.scrollTo(target, true, "top top+=110px");
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    document.addEventListener("click", handleCategoriesClick);

    return () => {
      window.removeEventListener("scroll", updateNavbar);
      document.removeEventListener("click", handleCategoriesClick);
    };
  }, []);

  return null;
}
