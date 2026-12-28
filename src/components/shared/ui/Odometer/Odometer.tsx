"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/animations/gsap";
import styles from "./Odometer.module.scss";

const digitSets = ["0123456789", "٠١٢٣٤٥٦٧٨٩", "۰۱۲۳۴۵۶۷۸۹"];

/** Rolls each CMS digit independently, preserving separators, suffixes and digit script. */
export default function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const reels = Array.from(element.querySelectorAll<HTMLElement>("[data-odometer-reel]"));
    if (!reels.length) return;
    const timeline = gsap.timeline({ paused: true });
    reels.forEach((reel, index) => {
      timeline.fromTo(reel, { y: 0, yPercent: 0 }, {
        y: 0, yPercent: -Number(reel.dataset.steps) / 30 * 100,
        duration: 1.35 + Math.min(index, 5) * 0.08, ease: "power3.out",
      }, index * 0.045);
    });
    const trigger = ScrollTrigger.create({ trigger: element, start: "top 90%", once: true, onEnter: () => timeline.play() });
    return () => { trigger.kill(); timeline.revert(); };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <span className={styles.srOnly}>{value}</span>
      <span className={styles.number} aria-hidden="true" dir="ltr">
        {Array.from(value).map((character, index) => {
          const digits = digitSets.find(set => set.includes(character));
          if (!digits) return <span key={index}>{character}</span>;
          const steps = 20 + digits.indexOf(character);
          return (
            <span className={styles.digit} key={index}>
              <span className={styles.reel} data-odometer-reel="" data-steps={steps} style={{ transform: `translateY(${-steps / 30 * 100}%)` }}>
                {Array.from(digits.repeat(3)).map((digit, position) => <span className={styles.glyph} key={position}>{digit}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
