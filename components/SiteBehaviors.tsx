"use client";
import { useEffect } from "react";
import { assetBase } from "@/lib/assetBase";

/** Mounts the ported site behaviours (GSAP, Swiper, Bootstrap, 3D viewers) after hydration. */
export default function SiteBehaviors() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const modelViewerReady = document.querySelector("#heroStage model-viewer")
        ? import("@google/model-viewer").then(({ ModelViewerElement }) => {
            ModelViewerElement.dracoDecoderLocation = assetBase() + "vendor/draco/";
          }).catch((error) => console.error("[hero] 3D viewer failed to load", error))
        : Promise.resolve();
      const [, { initSite }] = await Promise.all([
        import("bootstrap/dist/js/bootstrap.bundle.min.js"),
        import("@/lib/legacy/main.js"),
      ]);
      if (!cancelled) {
        cleanup = initSite();
        window.dispatchEvent(new Event("site:behaviors-ready"));
      }
      await modelViewerReady;
    })();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return null;
}
