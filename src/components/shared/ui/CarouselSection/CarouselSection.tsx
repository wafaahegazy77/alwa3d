"use client";

import { Children, useRef, type ReactNode } from "react";
import { useSectionMotion } from "@/hooks/useSectionMotion";
import SectionHeading from "@/components/shared/ui/SectionHeading/SectionHeading";
import { carouselReveals, type CarouselReveal } from "./carouselReveals";
import { useCarousel } from "./useCarousel";
import styles from "./CarouselSection.module.scss";

/** Section heading, arrows and a responsive carousel. Slides are rendered on the server. */
export default function CarouselSection({ id, className = "", title, description, reveal, light, children }: {
  id?: string;
  className?: string;
  title: string;
  description: string;
  reveal: CarouselReveal;
  light?: boolean;
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const previous = useRef<HTMLButtonElement>(null);
  useCarousel(container, next, previous);
  useSectionMotion(section, carouselReveals[reveal]);

  return (
    <section ref={section} id={id} className={`section ${light ? "bg_light " : ""}${className}`} aria-label={title}>
      <div className="container">
        <SectionHeading title={title} description={description}>
          <div className={`arrows ${light ? styles.lightArrows : ""}`} data-heading-actions="">
            <button type="button" ref={next} className="swiper-button-next" aria-label={`التالي في ${title}`} />
            <button type="button" ref={previous} className="swiper-button-prev" aria-label={`السابق في ${title}`} />
          </div>
        </SectionHeading>
        <div ref={container} className={`swiper-container ${styles.carousel}`}>
          <div className={`swiper-wrapper ${styles.track}`}>
            {Children.map(children, (child) => <div className={`swiper-slide ${styles.slide}`}>{child}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
