import { useEffect, useMemo, useRef, type PointerEvent, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";

const HOME_X = 0.345;
const FOLLOW = 0.14;
const TILT_BY_SPEED = 0.35;

type Mover = { x: gsap.QuickToFunc; y: gsap.QuickToFunc; tilt: gsap.QuickToFunc };
type Pointer = Pick<PointerEvent, "clientX" | "movementX" | "pointerType">;

/** Floating product image that follows the hovered or focused row. */
export function useRowPreview(list: RefObject<HTMLElement | null>, stage: RefObject<HTMLElement | null>) {
  const mover = useRef<Mover | null>(null);
  const active = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const context = gsap.context(() => {
      gsap.set(element, { xPercent: -50, yPercent: -50 });
      const settings = { duration: prefersReducedMotion() ? 0.001 : 0.65, ease: "power3.out" };
      mover.current = {
        x: gsap.quickTo(element, "x", settings),
        y: gsap.quickTo(element, "y", settings),
        tilt: gsap.quickTo(element, "rotation", settings),
      };
    });
    return () => {
      mover.current = null;
      active.current = null;
      context.revert();
    };
  }, [stage]);

  return useMemo(() => {
    const target = (row: HTMLElement, pointer?: Pointer) => {
      const bounds = list.current!.getBoundingClientRect();
      const home = bounds.width * HOME_X;
      return {
        x: pointer ? home + (pointer.clientX - bounds.left - home) * FOLLOW : home,
        y: row.offsetTop + row.offsetHeight / 2,
      };
    };

    return {
      show(id: number, row: HTMLElement, pointer?: Pointer) {
        if (!mover.current || !stage.current || pointer?.pointerType === "touch") return;
        const next = stage.current.querySelector<HTMLElement>(`[data-preview="${id}"]`);
        if (!next || next === active.current) return;
        const { x, y } = target(row, pointer);
        const previous = active.current;
        // Appear beside the row, then glide between rows.
        mover.current.x(x, previous ? undefined : x);
        mover.current.y(y, previous ? undefined : y);
        active.current = next;
        const still = prefersReducedMotion();
        if (previous) gsap.to(previous, { opacity: 0, scale: still ? 1 : 0.75, duration: still ? 0 : 0.25, overwrite: true });
        gsap.fromTo(next,
          { opacity: 0, scale: still ? 1 : 0.55, rotation: still ? 0 : -14 },
          { opacity: 1, scale: 1, rotation: 0, duration: still ? 0 : 0.55, ease: "back.out(1.7)", overwrite: true });
      },
      move(row: HTMLElement, pointer: Pointer) {
        if (!mover.current || !active.current || pointer.pointerType === "touch") return;
        const { x, y } = target(row, pointer);
        mover.current.x(x);
        mover.current.y(y);
        if (!prefersReducedMotion()) mover.current.tilt(gsap.utils.clamp(-14, 14, pointer.movementX * TILT_BY_SPEED));
      },
      hide() {
        if (!active.current) return;
        gsap.to(active.current, { opacity: 0, scale: 0.7, duration: prefersReducedMotion() ? 0 : 0.25, overwrite: true });
        active.current = null;
      },
    };
  }, [list, stage]);
}
