import { useCallback, useEffect, useRef, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { heroThemes, heroVectors } from "./heroScene.mjs";

const FLOAT_SECONDS = [5, 7, 6, 8, 5.5, 6.5];
const REPEL_RADIUS = 400;
const PARALLAX = { front: 50, back: -30 };

type Viewer = HTMLElement & { cameraOrbit?: string };
type Vector = (typeof heroVectors)[number][number];

function placeVector(element: HTMLImageElement, vector: Vector) {
  if (element.getAttribute("src") !== vector.src) element.src = vector.src;
  element.style.left = `${vector.x}%`;
  element.style.top = `${vector.y}%`;
  element.style.width = `${vector.width}%`;
  element.style.zIndex = vector.front ? "3" : "1";
}

/**
 * Runs the approved hero scene: cursor-led camera, floating ingredients and the
 * spin between products. One ticker drives it, and it sleeps while off screen.
 * `onShow` fires at the middle of the spin, when the visible product may change.
 */
export function useHeroScene(root: RefObject<HTMLElement | null>, count: number, onShow: (index: number) => void) {
  const goToRef = useRef<(index: number) => void>(undefined);

  useEffect(() => {
    const header = root.current;
    const stage = header?.querySelector<HTMLElement>("[data-hero-stage]");
    const layer = header?.querySelector<HTMLElement>("[data-hero-vectors]");
    if (!header || !stage || !layer) return;
    const viewers = Array.from(stage.querySelectorAll<Viewer>("[data-hero-viewer]"));
    const elements = Array.from(layer.querySelectorAll<HTMLImageElement>("img"));

    let current = 0;
    let shown = 0;
    let queued: number | null = null;
    let switching = false;

    const setTheme = (index: number, duration: number) => {
      const [inner, middle, outer] = heroThemes[index];
      gsap.to(header, { "--h-inner": inner, "--h-mid": middle, "--h-outer": outer, duration, ease: "power2.inOut" });
    };

    if (prefersReducedMotion()) {
      goToRef.current = (index) => {
        current = index;
        setTheme(index, 0);
        elements.forEach((element, spriteIndex) => placeVector(element, heroVectors[index][spriteIndex]));
        onShow(index);
      };
      return () => { goToRef.current = undefined; };
    }

    const sprites = elements.map((element, index) => ({
      element, vector: heroVectors[0][index],
      x: 0, y: 0, repelX: 0, repelY: 0, rotation: 0, scale: 1, opacity: 1,
      parallax: heroVectors[0][index].front ? PARALLAX.front : PARALLAX.back,
    }));
    const spin = { orbit: 0, flat: 0, blur: 0 };
    const pointer = { x: 0, y: 0, clientX: -9999, clientY: -9999 };
    const eased = { x: 0, y: 0 };
    const box = { left: 0, top: 0, width: 0, height: 0 };
    let lastOrbit = "";
    let lastBlur = -1;

    const measure = () => {
      box.left = layer.offsetLeft;
      box.top = layer.offsetTop;
      box.width = layer.offsetWidth;
      box.height = layer.offsetHeight;
    };

    const tick = (time: number) => {
      // The only layout read of the frame happens before any write.
      const stageBox = stage.getBoundingClientRect();
      eased.x += (pointer.x - eased.x) * 0.05;
      eased.y += (pointer.y - eased.y) * 0.05;

      const orbit = `${(eased.x * 40 + spin.orbit).toFixed(2)}deg ${(90 + eased.y * 20).toFixed(2)}deg 125%`;
      const flat = `rotateY(${(eased.x * 24 + spin.flat).toFixed(2)}deg) rotateX(${(eased.y * -12).toFixed(2)}deg)`;
      if (orbit !== lastOrbit) {
        lastOrbit = orbit;
        // Hidden models are left alone, so only the jar on screen is redrawn.
        new Set([viewers[shown], viewers[current]]).forEach((viewer) => {
          if (viewer instanceof HTMLImageElement) viewer.style.transform = flat;
          else viewer.cameraOrbit = orbit;
        });
      }
      if (spin.blur !== lastBlur) {
        lastBlur = spin.blur;
        viewers.forEach((viewer) => {
          viewer.style.filter = spin.blur > 0.05 ? `blur(${spin.blur.toFixed(2)}px) drop-shadow(0 30px 40px rgba(0,0,0,.35))` : "";
        });
      }

      sprites.forEach((sprite, index) => {
        if (!switching) {
          const centerX = stageBox.left + box.left + box.width * sprite.vector.x / 100 + sprite.repelX;
          const centerY = stageBox.top + box.top + box.height * sprite.vector.y / 100 + sprite.repelY;
          const dx = pointer.clientX - centerX;
          const dy = pointer.clientY - centerY;
          const distance = Math.hypot(dx, dy) || 1;
          const force = distance < REPEL_RADIUS ? (REPEL_RADIUS - distance) / REPEL_RADIUS * -80 : 0;
          sprite.repelX += (dx / distance * force - sprite.repelX) * 0.1;
          sprite.repelY += (dy / distance * force - sprite.repelY) * 0.1;
        }
        const phase = (time + index * 0.7) * (Math.PI * 2 / FLOAT_SECONDS[index % FLOAT_SECONDS.length]);
        const x = sprite.x + sprite.repelX + eased.x * sprite.parallax;
        const y = sprite.y + sprite.repelY + eased.y * sprite.parallax + Math.sin(phase) * 15;
        const rotation = sprite.rotation + Math.cos(phase) * 6 + sprite.repelX * 0.3;
        sprite.element.style.opacity = String(sprite.opacity);
        sprite.element.style.transform =
          `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${rotation.toFixed(2)}deg) scale(${sprite.scale.toFixed(3)})`;
      });
    };

    const context = gsap.context(() => {}, header);

    const goTo = (index: number) => {
      if (switching) { queued = index; return; }
      if (index === current) return;
      switching = true;
      current = index;
      const jar = viewers[index].parentElement!;
      const jarX = jar.parentElement!.offsetLeft;
      const jarY = jar.parentElement!.offsetTop;

      context.add(() => {
        setTheme(index, 1.5);
        gsap.timeline()
          .to(spin, { orbit: 360, flat: 90, blur: 15, duration: 0.6, ease: "power2.in" })
          .add(() => { shown = index; onShow(index); })
          // A flat picture turns edge-on, changes, and opens again: never shown mirrored.
          .set(spin, { flat: -90 })
          .to(spin, { orbit: 720, blur: 0, duration: 1.5, ease: "back.out(0.7)" })
          .to(spin, { flat: 0, duration: 0.9, ease: "power3.out" }, "<")
          .set(spin, { orbit: 0, blur: 0 });

        const swap = gsap.timeline({
          onComplete: () => {
            switching = false;
            const next = queued;
            queued = null;
            if (next !== null) goTo(next);
          },
        });
        sprites.forEach((sprite, spriteIndex) => {
          const next = heroVectors[index][spriteIndex];
          const { vector } = sprite;
          swap.to(sprite, {
            x: jarX - (box.left + box.width * vector.x / 100),
            y: jarY - (box.top + box.height * vector.y / 100),
            rotation: "+=45", scale: 0.1, opacity: 0, duration: 0.5, ease: "power2.in",
          }, 0)
            .add(() => {
              sprite.vector = next;
              sprite.parallax = next.front ? PARALLAX.front : PARALLAX.back;
              placeVector(sprite.element, next);
            }, 0.5)
            .to(sprite, {
              x: gsap.utils.random(-30, 30), y: gsap.utils.random(-30, 30), repelX: 0, repelY: 0,
              rotation: gsap.utils.random(-25, 25), scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.5)",
            }, 0.7 + spriteIndex * 0.04);
        });
      });
    };
    goToRef.current = goTo;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = event.clientY / window.innerHeight - 0.5;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const visibility = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      if (entry.isIntersecting) gsap.ticker.add(tick);
    });
    visibility.observe(header);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // The other scenes' ingredients are fetched after the first view has settled.
    const preload = window.setTimeout(() => {
      heroVectors.slice(1, count).flat().forEach(({ src }) => { new Image().src = src; });
    }, 1500);

    return () => {
      goToRef.current = undefined;
      window.clearTimeout(preload);
      window.removeEventListener("pointermove", onPointerMove);
      resize.disconnect();
      visibility.disconnect();
      gsap.ticker.remove(tick);
      context.revert();
    };
  }, [root, count, onShow]);

  return useCallback((index: number) => goToRef.current?.(index), []);
}
