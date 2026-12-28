"use client";

import { useEffect } from "react";

/** Starts smooth scrolling once the page is interactive. */
export default function SiteBehaviors() {
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    void import("@/lib/animations/smoothScroll").then(({ startSmoothScroll }) => {
      if (cancelled) return;
      stop = startSmoothScroll();
      window.dispatchEvent(new Event("site:behaviors-ready"));
    }).catch((error) => console.error("[site] smooth scrolling failed to load", error));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
