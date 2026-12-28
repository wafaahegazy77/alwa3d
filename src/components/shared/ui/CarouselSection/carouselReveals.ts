import type { MotionScope } from "@/hooks/useSectionMotion";
import { gsap } from "@/lib/animations/gsap";

export type CarouselReveal = "rise" | "unveil" | "fold";

/** Only the slides a visitor can see first take part. */
const VISIBLE = 4;

/** Categories: the green panel grows, then the jar drops in and its text settles. */
function rise({ select }: MotionScope) {
  const cards = select("[data-category-card]").slice(0, VISIBLE);
  if (!cards.length) return;
  const timeline = gsap.timeline({ scrollTrigger: { trigger: cards[0], start: "top 82%", once: true } });
  cards.forEach((card, index) => {
    const at = index * 0.12;
    timeline
      .from(card.querySelector("[data-category-panel]"), {
        clipPath: "inset(100% 0% 0% 0% round 20px)", duration: 0.75, ease: "power4.inOut", clearProps: "clipPath",
      }, at)
      .from(card.querySelector("[data-category-jar]"), {
        yPercent: -28, rotation: index % 2 ? 9 : -9, scale: 0.82, opacity: 0, duration: 0.85,
        ease: "back.out(1.5)", clearProps: "transform,opacity",
      }, at + 0.35)
      .from(card.querySelectorAll("[data-category-text] > *"), {
        y: 18, opacity: 0, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity",
      }, at + 0.5);
  });
}

/** Best sellers: each photo is unveiled from the top while it settles to scale. */
function unveil({ select }: MotionScope) {
  const cards = select("[data-product-card]").slice(0, VISIBLE);
  if (!cards.length) return;
  const timeline = gsap.timeline({ scrollTrigger: { trigger: cards[0], start: "top 80%", once: true } });
  cards.forEach((card, index) => {
    const at = index * 0.13;
    timeline
      .from(card, { x: -46, opacity: 0, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" }, at)
      .from(card.querySelector("[data-product-media]"), {
        clipPath: "inset(0% 0% 100% 0%)", duration: 0.95, ease: "power4.inOut", clearProps: "clipPath",
      }, at + 0.05)
      .from(card.querySelector("[data-product-photo]"), {
        scale: 1.3, duration: 1.25, ease: "power3.out", clearProps: "transform",
      }, at + 0.2);
  });
}

/** New arrivals: cards unfold toward the viewer from their top edge. */
function fold({ select, isDesktop }: MotionScope) {
  const cards = select("[data-product-card]").slice(0, VISIBLE);
  if (!cards.length) return;
  gsap.from(cards, {
    rotationX: isDesktop ? -42 : -20, y: 60, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 0%",
    duration: 1, ease: "power3.out", stagger: { each: 0.1, from: "end" }, clearProps: "transform,transformOrigin,opacity",
    scrollTrigger: { trigger: cards[0], start: "top 84%", once: true },
  });
}

export const carouselReveals = { rise, unveil, fold };
