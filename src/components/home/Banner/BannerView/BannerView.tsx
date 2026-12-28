"use client";

import { useRef, useState } from "react";
import { useInViewVideo } from "@/hooks/useInViewVideo";
import { useSectionMotion, type MotionScope } from "@/hooks/useSectionMotion";
import { gsap } from "@/lib/animations/gsap";
import { APPROVED_VIDEO } from "../bannerMedia.mjs";
import styles from "../Banner.module.scss";


/** The film opens from a rounded card to full bleed, and drifts slower than the page. */
function bannerMotion({ root, select, isDesktop }: MotionScope) {
  gsap.fromTo(select("[data-banner-frame]"), {
    clipPath: isDesktop ? "inset(9% 7% 9% 7% round 50px)" : "inset(4% 4% 4% 4% round 24px)",
  }, {
    clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
    scrollTrigger: { trigger: root, start: "top 90%", end: "top 15%", scrub: 0.6 },
  });
  if (isDesktop) {
    gsap.fromTo(select("[data-banner-media]"), { yPercent: -6, scale: 1.14 }, {
      yPercent: 6, scale: 1.14, ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    });
  }
  gsap.timeline({ scrollTrigger: { trigger: root, start: "top 45%", once: true }, defaults: { ease: "power4.out" } })
    .from(select("[data-banner-title]"), { yPercent: 115, duration: 1 }, 0)
    .from(select("[data-banner-copy]"), { yPercent: 110, duration: 0.8 }, 0.18)
    .from(select("[data-banner-action]"), { scale: 0.6, opacity: 0, duration: 0.55, ease: "back.out(1.8)", clearProps: "transform,opacity" }, 0.4);
}

export default function BannerView({ title, description, media }: {
  title: string;
  description: string;
  media: { type: "video" | "image"; src: string; poster: string | null };
}) {
  const root = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(media);
  // A missing CMS file falls back to the approved film, never to an empty banner.
  const showApproved = () => { if (shown.src !== APPROVED_VIDEO) setShown({ type: "video", src: APPROVED_VIDEO, poster: null }); };
  useSectionMotion(root, bannerMotion);
  useInViewVideo(player);

  return (
    <section ref={root} className={`section ${styles.banner}`} aria-label={title || "عرض مميز"}>
      <div className={styles.frame} data-banner-frame="">
        {shown.type === "image" ? (
          <img className={styles.media} data-banner-media="" src={shown.src} alt="" loading="lazy" onError={showApproved} />
        ) : (
          <video ref={player} className={styles.media} data-banner-media="" key={shown.src} src={shown.src} poster={shown.poster || undefined}
            muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onError={showApproved} />
        )}
      </div>
      <div className="container">
        <div className="col-lg-5">
          {title && <h2 className={`text-white fw-600 fsz-65 ${styles.title}`}>
            <span className={styles.mask}><span data-banner-title="">{title}</span></span>
          </h2>}
          {description && <div className="p text-white col-lg-9 mt-2 fsz-18">
            <span className={styles.mask}><span data-banner-copy="">{description}</span></span>
          </div>}
          <div className="d-flex mt-4">
            <div data-banner-action=""><a href="/products" className="butn secondary_butn"><span>تسوّق الآن</span></a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
