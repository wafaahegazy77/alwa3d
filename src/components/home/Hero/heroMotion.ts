import type { MotionScope } from "@/hooks/useSectionMotion";
import { gsap, SplitText } from "@/lib/animations/gsap";

/** After this long the visitor has already read the hero, so replaying it would be a flash. */
const LATE_START_MS = 3500;

function entrance({ select }: MotionScope) {
  const [heading] = select("[data-hero-heading]");
  const buttons = select("[data-hero-button]");
  const cards = select("[data-hero-card]");
  // These have CSS transitions for hover, which would smear a GSAP tween.
  gsap.set([...buttons, ...cards], { transition: "none" });

  const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
  if (heading) {
    const split = SplitText.create(heading, { type: "words", mask: "words", wordsClass: "heading-word" });
    intro.from(split.words, {
      yPercent: 120, rotation: 5, transformOrigin: "100% 100%", duration: 0.85, stagger: 0.055,
      onComplete: () => split.revert(),
    }, 0);
  }
  intro
    .from(select("[data-hero-copy]"), { yPercent: 105, duration: 0.7, clearProps: "transform" }, 0.25)
    .from(select("[data-hero-jar]"), { yPercent: 9, rotation: 7, scale: 0.9, duration: 1.15, clearProps: "transform" }, 0)
    .from(buttons, { x: 34, opacity: 0, duration: 0.55, stagger: 0.08, clearProps: "transform,opacity,transition" }, 0.4)
    .from(cards, { y: 70, rotation: (index) => (index - 1) * 6, opacity: 0, duration: 0.7, stagger: 0.07, ease: "back.out(1.5)", clearProps: "transform,opacity,transition" }, 0.45)
    .from(select("[data-hero-arrow]"), { scale: 0, duration: 0.4, stagger: 0.06, ease: "back.out(2)", clearProps: "transform" }, 0.75);
}

/** Leaving the hero, the copy lifts away while the jar sinks at half the page's speed. */
function exit({ root, select, isDesktop }: MotionScope) {
  const timeline = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  if (isDesktop) timeline.to(select("[data-hero-text]"), { y: -90, opacity: 0.15 }, 0);
  timeline.to(select("[data-hero-depth]"), { yPercent: isDesktop ? 16 : 8, scale: 1.05 }, 0);
}

export function heroMotion(scope: MotionScope) {
  if (window.scrollY < 40 && performance.now() < LATE_START_MS) entrance(scope);
  exit(scope);
}
