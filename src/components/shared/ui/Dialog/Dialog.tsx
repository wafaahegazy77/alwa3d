"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getSmoother } from "@/lib/animations/smoother";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import styles from "./Dialog.module.scss";

/**
 * Modal built on the native <dialog>: it opens above every stacking context, keeps
 * focus inside, closes with Escape and returns focus to the button that opened it.
 * `locked` keeps it open while a request is running.
 */
export default function Dialog({ open, onClose, locked = false, labelledBy, describedBy, className = "", children }: {
  open: boolean;
  onClose: () => void;
  locked?: boolean;
  labelledBy: string;
  describedBy?: string;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const requestClose = () => { if (!locked) onClose(); };

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    const smoother = getSmoother();
    const { overflow } = document.documentElement.style;
    element.showModal();
    smoother?.paused(true);
    document.documentElement.style.overflow = "hidden";
    const tween = prefersReducedMotion() ? null : gsap.from(element, {
      y: 36, rotationX: -14, scale: 0.96, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%",
      duration: 0.42, ease: "power3.out", clearProps: "transform,transformOrigin,opacity",
    });
    return () => {
      tween?.revert();
      element.close();
      document.documentElement.style.overflow = overflow;
      smoother?.paused(false);
    };
  }, [open]);

  return (
    <dialog ref={dialog} className={`${styles.dialog} ${className}`} aria-labelledby={labelledBy} aria-describedby={describedBy}
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      // A press that starts on the backdrop lands on the dialog element itself.
      onPointerDown={(event) => { if (event.target === event.currentTarget) requestClose(); }}>
      {open && <div className={styles.body}>{children}</div>}
    </dialog>
  );
}
