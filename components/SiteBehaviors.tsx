"use client";
import { useEffect } from "react";
import { assetBase } from "@/lib/assetBase";

/** Mounts the ported site behaviours (GSAP, Swiper, Bootstrap, 3D viewers) after hydration. */
export default function SiteBehaviors() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      await import("bootstrap/dist/js/bootstrap.bundle.min.js");
      const { ModelViewerElement } = await import("@google/model-viewer");
      // Self-hosted Draco decoders (no runtime dependency on gstatic.com)
      (ModelViewerElement as any).dracoDecoderLocation = assetBase() + "vendor/draco/";
      const { initSite } = await import("@/lib/legacy/main.js");
      if (!cancelled) {
        cleanup = initSite();
        window.dispatchEvent(new Event("site:behaviors-ready"));
      }
    })();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return null;
}
