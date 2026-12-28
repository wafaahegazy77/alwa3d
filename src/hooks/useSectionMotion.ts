import { useEffect, useLayoutEffect, type RefObject } from "react";
import { DESKTOP_QUERY, gsap, MOTION_QUERY } from "@/lib/animations/gsap";

export type MotionScope = {
  root: HTMLElement;
  select: (selector: string) => HTMLElement[];
  isDesktop: boolean;
};

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Runs a section's animations inside a scoped gsap.matchMedia().
 * They rebuild across the desktop breakpoint, never run with reduced motion,
 * and are reverted with their ScrollTriggers on unmount. `setup` must be a
 * module-level function so it stays stable between renders.
 */
export function useSectionMotion(
  ref: RefObject<HTMLElement | null>,
  setup: (scope: MotionScope) => void | (() => void),
) {
  useBrowserLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = gsap.matchMedia(root);
    media.add({ motion: MOTION_QUERY, isDesktop: DESKTOP_QUERY }, (context) => {
      const { motion, isDesktop } = context.conditions as { motion: boolean; isDesktop: boolean };
      if (!motion) return;
      return setup({
        root,
        isDesktop,
        select: (selector) => Array.from(root.querySelectorAll<HTMLElement>(selector)),
      }) || undefined;
    });
    return () => media.revert();
  }, [ref, setup]);
}
