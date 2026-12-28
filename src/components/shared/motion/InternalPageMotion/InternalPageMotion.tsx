"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, MOTION_QUERY, ScrollTrigger } from "@/lib/animations/gsap";
import { buildEntrance, type MotionKind } from "./recipes";

const kinds = new Set<MotionKind>(["heading", "product", "gallery", "form", "summary", "panel", "row", "navigation", "faq", "category", "metric", "journey", "legal", "purchase", "checkout", "review"]);

/** Enhances internal pages after hydration, including content loaded by client components. */
export default function InternalPageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("#smooth-content main");
    if (!root) return;
    const media = gsap.matchMedia();
    media.add(MOTION_QUERY, () => {
      const seen = new WeakSet<HTMLElement>();
      const contexts = new Map<HTMLElement, gsap.Context>();
      let frame = 0;
      const scan = () => {
        frame = 0;
        contexts.forEach((context, element) => {
          if (!root.contains(element)) { context.revert(); contexts.delete(element); }
        });
        const targets = root.querySelectorAll<HTMLElement>("[data-motion], [data-motion-item], article, h1, h2");
        let index = 0;
        targets.forEach(element => {
          if (seen.has(element) || element.closest("dialog, [role='dialog'], [hidden], [aria-hidden='true']")) return;
          const explicit = element.dataset.motion as MotionKind | undefined;
          const kind: MotionKind = explicit && kinds.has(explicit) ? explicit :
            element.hasAttribute("data-product-card") ? "product" :
            element.matches("h1, h2") ? "heading" :
            element.matches("article") ? "row" : "panel";
          // Headings inside a component are animated by that component's recipe.
          if (kind === "heading" && element.closest("[data-motion], [data-motion-item], article")) return;
          if (!explicit && element.closest("[data-motion]") !== element && element.closest("[data-motion]")) return;
          if (element.closest("[data-motion-item]") !== element && element.closest("[data-motion-item]")) return;
          seen.add(element);
          const delay = kind === "heading" ? 0 : (index++ % 4) * 0.035;
          contexts.set(element, gsap.context(() => {
            const timeline = buildEntrance(element, kind, delay);
            ScrollTrigger.create({ trigger: element, start: "top 94%", once: true, onEnter: () => timeline.play() });
          }, element));
        });
      };
      scan();
      const observer = new MutationObserver(() => { if (!frame) frame = requestAnimationFrame(scan); });
      observer.observe(root, { childList: true, subtree: true });
      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        contexts.forEach(context => context.revert());
      };
    });
    return () => media.revert();
  }, [pathname]);
  return null;
}
