import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

/** Owns one Swiper instance. Breakpoints match the widths in CarouselSection.module.scss. */
export function useCarousel(
  container: RefObject<HTMLElement | null>,
  next: RefObject<HTMLElement | null>,
  previous: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void import("swiper").then(({ default: Swiper }) => {
      if (cancelled || !container.current) return;
      const swiper = new Swiper(container.current, {
        speed: prefersReducedMotion() ? 0 : 800,
        slidesPerView: 1,
        spaceBetween: 15,
        watchOverflow: true,
        navigation: { nextEl: next.current, prevEl: previous.current },
        breakpoints: {
          640: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
        },
      });
      destroy = () => swiper.destroy(true, false);
    }).catch((error) => console.error("[carousel] failed to load", error));
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [container, next, previous]);
}
