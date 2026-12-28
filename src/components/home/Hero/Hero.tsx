"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSectionMotion } from "@/hooks/useSectionMotion";
import { assetBase } from "@/lib/assetBase";
import { heroMotion } from "./heroMotion";
import { heroInitialVectors, heroModels, heroProductMedia } from "./heroScene.mjs";
import { useHeroScene } from "./useHeroScene";
import styles from "./Hero.module.scss";

export type HeroProduct = {
  id: string | number;
  title: string;
  packages: string;
  image: string | null;
};

/** Approved jars, shown without a name when there is no product to present. */
const designSlides: HeroProduct[] = [1, 2, 3].map((number) => ({ id: `design-${number}`, title: "", packages: "", image: null }));

const modelViewerProps = {
  "environment-image": "neutral", exposure: "1.3", "shadow-intensity": "0", "interaction-prompt": "none",
  "disable-zoom": true, "disable-pan": true, "camera-orbit": "0deg 90deg 125%", "field-of-view": "30deg",
};

export default function Hero({ title, description, products }: {
  title: string;
  description: string;
  products: HeroProduct[];
}) {
  const root = useRef<HTMLElement>(null);
  const slides = (products.length ? products : designSlides).slice(0, 3);
  const visuals = slides.map((product, index) => heroProductMedia(product.image, index));
  const usesModels = visuals.some((visual) => visual.type === "model");
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const showProduct = useHeroScene(root, slides.length, setShown);
  useSectionMotion(root, heroMotion);

  const select = useCallback((index: number) => {
    const next = (index + slides.length) % slides.length;
    setSelected(next);
    showProduct(next);
  }, [showProduct, slides.length]);

  useEffect(() => {
    if (!usesModels) return;
    import("@google/model-viewer").then(({ ModelViewerElement }) => {
      ModelViewerElement.dracoDecoderLocation = `${assetBase()}vendor/draco/`;
      // On slow GPUs the viewer lowers its resolution step by step, and the jar can
      // disappear after a product change. Holding full resolution keeps it on screen.
      ModelViewerElement.minimumRenderScale = 1;
    }).catch((error) => console.error("[hero] 3D viewer failed to load", error));
  }, [usesModels]);

  return (
    <header className={styles.hero} ref={root}>
      {visuals[0].type === "image"
        ? <link rel="preload" as="image" href={visuals[0].src} fetchPriority="high" />
        : <link rel="preload" as="fetch" href={heroModels[0].model} crossOrigin="anonymous" />}
      <img src="/images/hero_shadow.png" className={styles.shadow} alt="" />
      <div className={`container ${styles.content}`}>
        <div className="col-lg-5" data-hero-text="">
          {title && <h1 className={`text-white fw-600 fsz-60 ${styles.title}`} data-hero-heading="">{title}</h1>}
          {description && <div className="p text-white col-lg-9 mt-2 fsz-18">
            <span className={styles.mask}><span data-hero-copy="">{description}</span></span>
          </div>}
          <div className="d-flex gap-3 mt-4">
            <a href="/products" className="butn secondary_butn" data-hero-button=""><span>تسوّق الآن</span></a>
            <a href="#categories" className="butn white_border_butn" data-hero-button=""><span>تصفّح التصنيفات</span></a>
          </div>
        </div>
      </div>
      <div className={styles.stage} data-hero-stage="">
        <div className={styles.depth} data-hero-depth="">
          <div className={styles.vectors} data-hero-vectors="" aria-hidden="true">
            {heroInitialVectors.map((vector) => (
              <img key={vector.src} src={vector.src} alt="" loading="eager" decoding="async"
                style={{ left: `${vector.x}%`, top: `${vector.y}%`, width: `${vector.width}%`, zIndex: vector.front ? 3 : 1, transform: "translate(-50%, -50%)" }} />
            ))}
          </div>
          <div className={styles.can}>
            <div className={styles.canInner} data-hero-jar="">
              {slides.map((product, index) => {
                const className = `${styles.viewer} ${index === shown ? styles.active : ""}`;
                return visuals[index].type === "image" ? (
                  <img key={product.id} className={className} data-hero-viewer="" src={visuals[index].src}
                    alt={index === shown ? product.title : ""} fetchPriority={index === 0 ? "high" : "low"} />
                ) : (
                  <model-viewer key={product.id} class={className} data-hero-viewer="" src={visuals[index].src}
                    alt={product.title || "عبوة من متجر الوعد"} aria-hidden={index !== shown} loading={index === 0 ? "eager" : "auto"} {...modelViewerProps}>
                    <span slot="poster" />
                  </model-viewer>
                );
              })}
            </div>
          </div>
        </div>
        {slides.length > 1 && <>
          <div className={styles.cards} role="group" aria-label="اختيار المنتج المعروض">
            {slides.map((product, index) => (
              <button type="button" key={product.id} data-hero-card="" aria-pressed={index === selected} aria-label={product.title ? undefined : `عرض العبوة ${index + 1}`}
                className={`${styles.productCard} ${index === selected ? styles.active : ""}`} onClick={() => select(index)}>
                {visuals[index].type === "image" ? (
                  <img src={visuals[index].src} alt="" />
                ) : (
                  <model-viewer class={styles.cardModel} src={visuals[index].src} loading="eager"
                    aria-hidden="true" tabIndex={-1} {...modelViewerProps}>
                    <span slot="poster" />
                  </model-viewer>
                )}
                {product.title && <b dir="rtl">{product.title}</b>}
                {product.packages && <small dir="rtl">{product.packages}</small>}
              </button>
            ))}
          </div>
          <div className={styles.arrows}>
            <button type="button" data-hero-arrow="" onClick={() => select(selected - 1)} aria-label="المنتج السابق">→</button>
            <button type="button" data-hero-arrow="" onClick={() => select(selected + 1)} aria-label="المنتج التالي">←</button>
          </div>
        </>}
      </div>
    </header>
  );
}
