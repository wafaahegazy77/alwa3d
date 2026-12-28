"use client";

import { useRef } from "react";
import { useInViewVideo } from "@/hooks/useInViewVideo";
import { useSectionMotion, type MotionScope } from "@/hooks/useSectionMotion";
import { gsap } from "@/lib/animations/gsap";
import { useReviewSlider } from "../useReviewSlider";
import styles from "../Reviews.module.scss";

export type ReviewItem = { id: number; name: string; body: string; initial: string; avatar: string | null };

/** The two cards close in from both sides, then the rating counts up star by star. */
function reviewsMotion({ root, select, isDesktop }: MotionScope) {
  const [content, film] = select("[data-review-card]");
  gsap.timeline({ scrollTrigger: { trigger: root, start: "top 74%", once: true }, defaults: { ease: "power3.out" } })
    .from(content, isDesktop ? { xPercent: 14, rotation: 2.5, opacity: 0, duration: 0.9 } : { y: 40, opacity: 0, duration: 0.7 }, 0)
    .from(film, isDesktop ? { xPercent: -14, rotation: -2.5, opacity: 0, duration: 0.9 } : { y: 40, opacity: 0, duration: 0.7 }, 0.08)
    .from(select("[data-review-mark]"), { scale: 0, rotation: -40, duration: 0.7, ease: "back.out(2)" }, 0.4)
    .from(select("[data-review-star]"), { scale: 0, rotation: -72, duration: 0.45, stagger: 0.09, ease: "back.out(2.4)" }, 0.6);
}

export default function ReviewsView({ items, average, failed }: {
  items: ReviewItem[];
  average: number | null;
  failed: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const slider = useRef<HTMLDivElement>(null);
  const { current, next, previous } = useReviewSlider(slider, items.length);
  useSectionMotion(root, reviewsMotion);
  useInViewVideo(video);

  return (
    <section ref={root} className="section" aria-label="آراء عملائنا">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-6">
            <div className={`${styles.card} ${styles.content}`} data-review-card="">
              <h2 className={styles.title}>آراء عملائنا</h2>
              <div className={styles.mark}>
                <i className="fa-solid fa-quote-right" data-review-mark="" aria-hidden="true"></i>
                {average !== null && (
                  <div className={styles.stars} role="img" aria-label={`متوسط التقييم ${average.toFixed(1)} من 5`}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <i key={index} data-review-star="" className={`${index + 1 <= Math.round(average) ? "fa-solid" : "fa-regular"} fa-star`}></i>
                    ))}
                  </div>
                )}
              </div>
              <div ref={slider} className={`swiper-container ${styles.slider}`}>
                <div className="swiper-wrapper">
                  {items.map((review) => (
                    <div className={`swiper-slide ${styles.slide}`} key={review.id}>
                      <blockquote>{review.body}</blockquote>
                      <div className={styles.author}>
                        {review.avatar ? <img className={styles.avatar} src={review.avatar} alt="" loading="lazy" />
                          : <span className={styles.avatar} aria-hidden="true">{review.initial}</span>}
                        <span>{review.name}</span>
                      </div>
                    </div>
                  ))}
                  {!items.length && <div className={`swiper-slide ${styles.slide}`}>
                    <p role={failed ? "status" : undefined}>{failed ? "تعذر تحميل آراء العملاء الآن." : "لا توجد آراء منشورة حاليًا."}</p>
                  </div>}
                </div>
              </div>
              {items.length > 1 && (
                <div className={styles.controls}>
                  <button className={styles.arrow} type="button" onClick={previous} aria-label="الرأي السابق">
                    <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                  </button>
                  <div className={styles.progress} aria-hidden="true">
                    <span style={{ transform: `scaleX(${(current + 1) / items.length})` }}></span>
                  </div>
                  <span className={styles.count} aria-label={`${current + 1} من ${items.length}`}><b>{current + 1}</b>/<span>{items.length}</span></span>
                  <button className={styles.arrow} type="button" onClick={next} aria-label="الرأي التالي">
                    <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <div className={`${styles.card} ${styles.film}`} data-review-card="">
              <video ref={video} src="/images/testimonials.mp4" muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
