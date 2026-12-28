"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import { getSmoother } from "@/lib/animations/smoother";
import { scoped } from "@/lib/utils/cx";
import styles from "./ProductGallery.module.scss";

const cx = scoped(styles);
const FALLBACK = "/images/prod-default.png";
type MainSwiper = { slideTo: (index: number) => void; destroy: (all: boolean, styles: boolean) => void; activeIndex: number };

/** Main image, thumbnails and a full-screen view. The libraries load only when they are needed. */
export default function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const swiper = useRef<MainSwiper | null>(null);
  const [current, setCurrent] = useState(0);
  const [broken, setBroken] = useState<string[]>([]);
  const shown = images.filter((src) => !broken.includes(src));
  const list = shown.length ? shown : [FALLBACK];
  const count = list.length;

  useEffect(() => {
    if (count < 2) return;
    let cancelled = false;
    void import("swiper").then(({ default: Swiper }) => {
      if (cancelled || !main.current) return;
      swiper.current = new Swiper(main.current, {
        slidesPerView: 1, speed: prefersReducedMotion() ? 0 : 500,
        on: { slideChange(this: MainSwiper) { setCurrent(this.activeIndex); } },
      }) as unknown as MainSwiper;
    }).catch((error) => console.error("[gallery] failed to load", error));
    return () => {
      cancelled = true;
      swiper.current?.destroy(true, true);
      swiper.current = null;
      setCurrent(0);
    };
  }, [count]);

  const enlarge = async (index: number) => {
    const { Fancybox } = await import("@fancyapps/ui");
    const smoother = getSmoother();
    smoother?.paused(true);
    Fancybox.show(list.map((src) => ({ src, type: "image" as const })), {
      startIndex: index,
      l10n: { CLOSE: "إغلاق", NEXT: "التالي", PREV: "السابق", MODAL: "يمكنك إغلاق العرض بمفتاح Esc" },
      on: { destroy: () => { smoother?.paused(false); } },
    });
  };

  return (
    <div data-motion="gallery" className={cx("product_imgs")} ref={root}>
      <div className={cx("swiper-container gallery-top")} ref={main}>
        <div className="swiper-wrapper">
          {list.map((src, index) => (
            <div className={cx("swiper-slide")} key={src}>
              <a href={src} aria-label={`تكبير صورة ${title}`} tabIndex={index === current ? 0 : -1} onClick={(event) => { event.preventDefault(); void enlarge(index); }}>
                <img src={src} data-gallery-main="" className={cx("main_product_img")} fetchPriority={index === 0 ? "high" : "low"} alt={index === 0 ? title : `${title}، صورة ${index + 1}`}
                  onError={() => { if (src !== FALLBACK) setBroken((all) => [...all, src]); }} />
              </a>
            </div>
          ))}
        </div>
      </div>
      {count > 1 && (
        <div className={cx("thumbs")} role="group" aria-label="صور المنتج">
          {list.map((src, index) => (
            <button type="button" key={src} className={cx("thumb", index === current && "active")} aria-label={`صورة ${index + 1}`} aria-pressed={index === current}
              onClick={() => { setCurrent(index); swiper.current?.slideTo(index); }}><img src={src} alt="" loading="lazy" /></button>
          ))}
        </div>
      )}
    </div>
  );
}
