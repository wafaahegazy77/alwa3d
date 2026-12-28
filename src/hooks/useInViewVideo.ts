import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

const STILL_SECOND = 3;

/** Plays a muted background video only while visible. Reduced motion shows a still. */
export function useInViewVideo(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      // Both films open on black, so the still is taken from inside the shot.
      video.currentTime = STILL_SECOND;
      return;
    }
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => { /* Autoplay blocked: the first frame stays. */ });
      else video.pause();
    }, { rootMargin: "200px 0px" });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [ref]);
}
