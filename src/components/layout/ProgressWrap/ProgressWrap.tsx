"use client";

import { useEffect, useRef } from "react";

const RING = 307.919;

type SmootherWindow = Window & { ScrollSmoother?: { get?: () => { scrollTo: (top: number, smooth: boolean) => void } | null } };

/** Scroll-to-top button with a progress ring. It appears once the page has moved. */
export default function ProgressWrap() {
  const button = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGPathElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(window.scrollY / distance, 1) : 0;
      button.current?.classList.toggle("active-progress", window.scrollY > 300);
      if (ring.current) ring.current.style.strokeDashoffset = String(RING * (1 - progress));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const toTop = () => {
    const smoother = (window as SmootherWindow).ScrollSmoother?.get?.();
    if (smoother) smoother.scrollTo(0, true);
    else window.scrollTo({ top: 0 });
  };

  return (
    <button type="button" className="progress-wrap" ref={button} onClick={toTop} aria-label="العودة إلى أعلى الصفحة">
      <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102" aria-hidden="true">
        <path ref={ring} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" style={{ strokeDasharray: `${RING}, ${RING}`, strokeDashoffset: RING }} />
      </svg>
    </button>
  );
}
