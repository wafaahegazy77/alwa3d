"use client";

import { useEffect, type RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import { jarKeys, pathOffsetAtProgress } from "./featuresMotionMath.mjs";

/** Owns the sequence's animations and releases them when the section unmounts. */
export function useFeaturesMotion(sectionRef: RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const jar = section.querySelector<HTMLElement>("[data-feature-jar]");
    const line = section.querySelector<SVGPathElement>("[data-feature-line]");
    const foot = section.querySelector<HTMLElement>("[data-feature-foot]");
    const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-feature-card]"));
    if (!jar || !line || !foot || !cards.length) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      let context: gsap.Context | undefined;
      let resizeTimer: ReturnType<typeof setTimeout>;
      let refreshFrame = 0;
      let lastWidth = window.innerWidth;
      let lastHeight = window.innerHeight;

      const refresh = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      const build = () => {
        context?.revert();
        context = gsap.context(() => {
          const height = section.offsetHeight;
          const viewportHeight = window.innerHeight;
          if (!height) return;
          const distance = height - viewportHeight / 2;
          const hold = Math.round(viewportHeight * 1.1);
          const widthUnit = section.offsetWidth / 100;
          const x = (percent: number) => section.offsetWidth * percent / 100;
          const y = (percent: number) => section.offsetHeight * percent / 100;
          const keys: number[][] = jarKeys(count);
          const last = keys[keys.length - 1];
          keys.push([distance / height * 100, 50, 0, last[3]]);
          const first = keys[0];
          const baseWidth = first[3];
          const time = (percent: number) => height * percent / 100;
          const finalY = () => height - (32.6 - (29.2 * (555 / 445)) / 2) * widthUnit;

          let length = 0;
          const samples: number[] = [];
          try {
            length = line.getTotalLength();
            const viewHeight = line.ownerSVGElement?.viewBox.baseVal.height || 2716;
            let maximum = -Infinity;
            for (let index = 0; index <= 500; index++) {
              maximum = Math.max(maximum, line.getPointAtLength(length * index / 500).y / viewHeight);
              samples.push(maximum);
            }
          } catch {
            length = 0;
          }
          let previousOffset = -1;
          const draw = (progress: number) => {
            if (!length) return;
            const offset = pathOffsetAtProgress(samples, length, progress);
            if (offset === previousOffset) return;
            previousOffset = offset;
            line.style.strokeDashoffset = String(offset);
          };

          gsap.set(jar, {
            left: 0, top: 0, xPercent: -50, yPercent: -50,
            x: x(first[1]), y: y(first[0]), rotation: first[2], scale: 1, force3D: true,
          });
          gsap.set(foot, { x: 0, xPercent: -50, y: viewportHeight * 0.55, opacity: 0, force3D: true });
          if (length) gsap.set(line, { strokeDasharray: `${length} ${length + 10}`, strokeDashoffset: length });

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section, start: "top center",
              end: () => `bottom bottom-=${hold}`,
              scrub: 1, invalidateOnRefresh: true,
            },
          });
          const progress = { y: 0 };
          timeline.to(progress, {
            y: distance, duration: distance,
            onUpdate: () => draw((progress.y + viewportHeight * 0.3) / height),
          }, 0);
          keys.slice(1).forEach((key, index) => {
            const previous = keys[index];
            timeline.to(jar, {
              x: () => x(key[1]), y: () => y(key[0]), rotation: key[2],
              scale: key[3] / baseWidth,
              duration: time(key[0]) - time(previous[0]),
              ease: index === 0 ? "sine.inOut" : "none",
            }, time(previous[0]));
          });
          timeline.to(jar, {
            x: () => x(49.9), y: finalY, rotation: 0, scale: 29.2 / baseWidth,
            duration: hold * 0.5, ease: "power2.inOut",
          }, distance + hold * 0.02);
          if (length) timeline.to(line, { strokeDashoffset: 0, duration: hold * 0.6 }, distance + hold * 0.02);
          timeline.to(foot, { y: 0, opacity: 1, duration: hold * 0.5, ease: "power3.out" }, distance + hold * 0.1);
          timeline.set({}, {}, distance + hold);

          ScrollTrigger.create({
            trigger: section, start: "bottom bottom", end: () => `+=${hold}`,
            pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true,
          });
          cards.forEach((card, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            const icon = card.querySelector("span");
            const text = Array.from(card.querySelectorAll("h3, p"));
            const reveal = gsap.timeline({
              scrollTrigger: {
                trigger: card, start: "top 98%", end: "top 60%",
                scrub: 1, invalidateOnRefresh: true,
              },
            });
            reveal.fromTo(card, {
              x: () => direction * window.innerWidth * 0.16,
              y: () => window.innerHeight * 0.22, opacity: 0, rotation: direction * 5,
            }, {
              x: 0, y: 0, opacity: 1, rotation: 0, duration: 1, ease: "power2.out",
            }, 0);
            if (icon) reveal.fromTo(icon, {
              scale: 0.88, rotation: direction * -10,
            }, {
              scale: 1, rotation: 0, duration: 0.65, ease: "power2.out",
            }, 0.18);
            if (text.length) reveal.fromTo(text, {
              y: 8, opacity: 0.65,
            }, {
              y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power2.out",
            }, 0.25);
          });
        }, section);
        refresh();
      };

      const onResize = () => {
        if (window.innerWidth === lastWidth && Math.abs(window.innerHeight - lastHeight) <= 120) return;
        lastWidth = window.innerWidth;
        lastHeight = window.innerHeight;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(build, 250);
      };
      build();
      window.addEventListener("resize", onResize);
      window.addEventListener("site:behaviors-ready", refresh);
      window.addEventListener("load", refresh);
      return () => {
        clearTimeout(resizeTimer);
        cancelAnimationFrame(refreshFrame);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("site:behaviors-ready", refresh);
        window.removeEventListener("load", refresh);
        context?.revert();
      };
    });
    // Small screens stack the cards: the jar rolls slightly and each card swings in from its side.
    media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(jar, { rotation: -10 }, {
        rotation: 8, ease: "none",
        scrollTrigger: { trigger: section, start: "top 80%", end: "top -30%", scrub: 0.5 },
      });
      cards.forEach((card, index) => gsap.from(card, {
        x: index % 2 ? -36 : 36, rotation: index % 2 ? -4 : 4, opacity: 0, duration: 0.7, ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: card, start: "top 88%", once: true },
      }));
      gsap.from(foot, { yPercent: 30, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: foot, start: "top 95%", once: true } });
    });
    return () => media.revert();
  }, [sectionRef, count]);
}
