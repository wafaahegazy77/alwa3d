import { useEffect, useRef, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";

/**
 * Moves between the steps of a form: the new step's rows arrive from the reading
 * side going forward and from the other side going back. The first step is not animated.
 */
export function useStepMotion(root: RefObject<HTMLElement | null>, step: number) {
  const previous = useRef(step);
  useEffect(() => {
    const from = previous.current;
    previous.current = step;
    if (from === step || !root.current || prefersReducedMotion()) return;
    const rows = root.current.querySelectorAll("[data-step-row]");
    if (!rows.length) return;
    const tween = gsap.from(rows, {
      x: step > from ? -34 : 34, opacity: 0, duration: 0.4, stagger: 0.045, ease: "power3.out", clearProps: "transform,opacity",
    });
    return () => { tween.revert(); };
  }, [root, step]);
}
