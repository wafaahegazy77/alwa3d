import { useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

type Slider = { realIndex: number; slideNext: () => void; slidePrev: () => void; autoplay: { start: () => void; stop: () => void }; destroy: (all: boolean, styles: boolean) => void };

/** Looping review slider. It rests while hovered or focused, and never auto-plays with reduced motion. */
export function useReviewSlider(container: RefObject<HTMLElement | null>, count: number) {
  const slider = useRef<Slider | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const element = container.current;
    if (!element || count < 2) return;
    let cancelled = false;
    const still = prefersReducedMotion();
    const rest = () => slider.current?.autoplay.stop();
    const resume = () => { if (!still) slider.current?.autoplay.start(); };
    const card = element.parentElement ?? element;

    void import("swiper").then(({ default: Swiper }) => {
      if (cancelled) return;
      slider.current = new Swiper(element, {
        slidesPerView: 1,
        speed: still ? 0 : 600,
        loop: true,
        autoplay: still ? false : { delay: 5000, disableOnInteraction: false },
        on: { slideChange(this: Slider) { setCurrent(this.realIndex); } },
      }) as Slider;
      card.addEventListener("pointerenter", rest);
      card.addEventListener("pointerleave", resume);
      card.addEventListener("focusin", rest);
      card.addEventListener("focusout", resume);
    }).catch((error) => console.error("[reviews] slider failed to load", error));

    return () => {
      cancelled = true;
      card.removeEventListener("pointerenter", rest);
      card.removeEventListener("pointerleave", resume);
      card.removeEventListener("focusin", rest);
      card.removeEventListener("focusout", resume);
      slider.current?.destroy(true, false);
      slider.current = null;
    };
  }, [container, count]);

  return {
    current,
    next: () => slider.current?.slideNext(),
    previous: () => slider.current?.slidePrev(),
  };
}
