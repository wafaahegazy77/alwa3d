import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);

export const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_QUERY = "(min-width: 992px)";

export const prefersReducedMotion = () => !window.matchMedia(MOTION_QUERY).matches;

export { gsap, ScrollTrigger, SplitText };
