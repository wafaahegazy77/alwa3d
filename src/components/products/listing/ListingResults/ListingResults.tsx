"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { getSmoother, refreshScroll } from "@/lib/animations/smoother";
import { useListing } from "../context/ListingContext";
import styles from "../styles/ProductListing.module.scss";

export default function ListingResults({ version, children }: { version: string; children: ReactNode }) {
  const { pending } = useListing();
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const element = root.current;
    if (!element) return;
    refreshScroll();
    if (element.getBoundingClientRect().top < 0) {
      const smoother = getSmoother();
      if (smoother) smoother.scrollTo(element, true, "top 150px");
      else element.scrollIntoView();
    }
    if (prefersReducedMotion()) return;
    const cards = Array.from(element.querySelectorAll("[data-product-card]")).slice(0, 9);
    if (!cards.length) return;
    const tween = gsap.from(cards, { y: 26, opacity: 0, duration: 0.45, stagger: 0.035, ease: "power3.out", clearProps: "transform,opacity" });
    return () => { tween.revert(); };
  }, [version]);
  return (
    <div ref={root} className={`${styles.results} ${pending ? styles.pending : ""}`} aria-busy={pending}>
      <p className="visually-hidden" role="status">{pending ? "جارٍ تحديث المنتجات" : ""}</p>
      {children}
    </div>
  );
}
