"use client";

import { useRef, type ReactNode } from "react";
import { useSectionMotion, type MotionScope } from "@/hooks/useSectionMotion";
import { gsap, SplitText } from "@/lib/animations/gsap";
import styles from "./SectionHeading.module.scss";

/** The title rises word by word from behind a mask, then its line and controls follow. */
function headingMotion({ root, select }: MotionScope) {
  const [title] = select("[data-heading-title]");
  const scrollTrigger = { trigger: root, start: "top 86%", once: true };
  if (title) {
    SplitText.create(title, {
      type: "words", mask: "words", wordsClass: "heading-word", autoSplit: true,
      onSplit: (split) => gsap.from(split.words, {
        yPercent: 120, rotation: 4, transformOrigin: "100% 100%",
        duration: 0.9, stagger: 0.07, ease: "power4.out", scrollTrigger,
        onComplete: () => split.revert(),
      }),
    });
  }
  const timeline = gsap.timeline({ scrollTrigger, defaults: { ease: "power3.out" } });
  const copy = select("[data-heading-copy]");
  const actions = select("[data-heading-actions] > *");
  if (copy.length) timeline.from(copy, { clipPath: "inset(0 0 0 100%)", x: 18, duration: 0.7, clearProps: "clipPath,transform" }, 0.25);
  if (actions.length) timeline.from(actions, { opacity: 0, scale: 0.7, duration: 0.45, stagger: 0.06, clearProps: "opacity,transform" }, 0.35);
}

export default function SectionHeading({ title, description, children }: {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, headingMotion);
  return (
    <div ref={root} className={`sec_head d-flex align-items-center justify-content-between mb-5 ${styles.heading}`}>
      <div className="text-content">
        <h2 className={`title fw-700 color_primary fsz-45 ${styles.title}`} data-heading-title="">{title}</h2>
        {description && <p className="p fsz-16" data-heading-copy="">{description}</p>}
      </div>
      {children}
    </div>
  );
}
