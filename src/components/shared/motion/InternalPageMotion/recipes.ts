import { gsap } from "@/lib/animations/gsap";

export type MotionKind = "heading" | "product" | "gallery" | "form" | "summary" | "panel" | "row" | "navigation" | "faq" | "category" | "metric" | "journey" | "legal" | "purchase" | "checkout" | "review";
type Timeline = gsap.core.Timeline;

/** Each recipe owns its targets. Swiper tracks and interactive controls are left untouched. */
export function buildEntrance(element: HTMLElement, kind: MotionKind, delay: number): Timeline {
  const tl = gsap.timeline({ paused: true });
  const find = (selector: string) => Array.from(element.querySelectorAll<HTMLElement>(selector));
  const add = (targets: HTMLElement[], from: gsap.TweenVars, to: gsap.TweenVars, at = 0) => {
    if (targets.length) tl.fromTo(targets, from, { ...to, clearProps: "transform,opacity,clipPath", immediateRender: true }, at + delay);
  };
  switch (kind) {
    case "heading":
      add([element], { y: 14, opacity: 0.55, clipPath: "inset(-15% 0 90% 0)" },
        { y: 0, opacity: 1, clipPath: "inset(-15% 0 -15% 0)", duration: 0.65, ease: "power3.out" });
      break;
    case "product":
      add([element], { y: 26, opacity: 0.55, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.68, ease: "power3.out" });
      add(find("[data-product-media] img"), { scale: 1.055 }, { scale: 1, duration: 0.85, ease: "power2.out" }, 0.08);
      break;
    case "gallery":
      add(find("[data-gallery-main], [data-gallery-main] img"), { scale: 0.96, opacity: 0.65 }, { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" });
      add(find("button"), { y: 12, opacity: 0.5 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.4, ease: "power2.out" }, 0.2);
      break;
    case "form":
      add([element], { y: 18, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" });
      add(find("form > .row > div, form > .auth_field, [role='tablist'], [data-motion-part='header']"), { y: 10, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.035, ease: "power2.out" }, 0.12);
      break;
    case "summary":
      add([element], { x: -14, opacity: 0.65 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      add(find("[data-motion-part='line']"), { x: -8, opacity: 0.5 }, { x: 0, opacity: 1, stagger: 0.055, duration: 0.4 }, 0.12);
      break;
    case "navigation":
      add([element], { x: 16, opacity: 0.65 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
      add(find("nav > a"), { x: 8, opacity: 0.55 }, { x: 0, opacity: 1, stagger: 0.035, duration: 0.35 }, 0.12);
      break;
    case "faq":
      add(find("[data-faq-intro]"), { y: 16, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      add(find("[data-faq-item]"), { y: 14, opacity: 0.5 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.5, ease: "power2.out" }, 0.12);
      break;

    case "category":
      add([element], { y: 20, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      add(find("[data-category-jar]"), { y: 15, rotation: -3, scale: 0.96 }, { y: 0, rotation: 0, scale: 1, duration: 0.85, ease: "power3.out" }, 0.1);
      add(find("[data-category-text]"), { y: 10, opacity: 0.6 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 0.2);
      break;
    case "metric":
      add([element], { y: 18, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      add(find("[data-motion-part='icon']"), { scale: 0.85, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.3)" }, 0.08);
      break;
    case "journey":
      add(find("[data-motion-part='icon']"), { scale: 0.85, rotation: -6, opacity: 0.6 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.65, ease: "power3.out" });
      add(find("[data-motion-part='content']"), { x: 14, opacity: 0.6 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, 0.15);
      break;
    case "legal":
      add([element], { y: 12, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" });
      break;
    case "purchase":
      add([element], { y: 16, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      add(find("[data-motion-part='price'], [data-motion-part='options']"), { y: 9, opacity: 0.65 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power2.out" }, 0.12);
      break;
    case "checkout":
      add([element], { y: 16, opacity: 0.7 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
      add(find("[data-motion-part='header']"), { x: 8, opacity: 0.65 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.1);
      break;
    case "review":
      add([element], { y: 12, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
      break;
    case "row":
      add([element], { x: -14, opacity: 0.6 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
      break;
    case "panel":
      add([element], { y: 18, opacity: 0.65, scale: 0.99 }, { y: 0, opacity: 1, scale: 1, duration: 0.62, ease: "power3.out" });
      break;
  }
  return tl;
}
