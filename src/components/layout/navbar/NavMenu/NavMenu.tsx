"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";

const DURATION = 0.32;

/** The collapsing menu on small screens. From 992px up it is always visible. */
export default function NavMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const toggler = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  if (open && !mounted) setMounted(true);

  useEffect(() => {
    const element = panel.current;
    if (!element || !mounted) return;
    if (prefersReducedMotion()) { if (!open) setMounted(false); return; }
    const tween = open
      ? gsap.fromTo(element, { height: element.offsetHeight === element.scrollHeight ? 0 : element.offsetHeight }, { height: "auto", duration: DURATION, ease: "power3.out", clearProps: "height" })
      : gsap.to(element, { height: 0, duration: DURATION * 0.8, ease: "power2.in", onComplete: () => { gsap.set(element, { clearProps: "height" }); setMounted(false); } });
    return () => { tween.kill(); };
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggler.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element).closest("[data-site-nav]")) close();
    };
    const wide = window.matchMedia("(min-width: 992px)");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return <>
    <button ref={toggler} className={`navbar-toggler ${open ? "active" : ""}`} type="button" aria-controls="siteMenu" aria-expanded={open} aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setOpen(!open)}>
      <span className="navbar-toggler-icon" />
    </button>
    <div ref={panel} className={`collapse navbar-collapse ${mounted ? "show" : ""}`} id="siteMenu"
      onClick={(event) => { if ((event.target as Element).closest("a")) setOpen(false); }}>
      {children}
    </div>
  </>;
}
