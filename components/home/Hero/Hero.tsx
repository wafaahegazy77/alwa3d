"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { heroInitialVectors, heroModels, heroProductMedia } from "./heroScene.mjs";
import styles from "./HeroText.module.scss";

export type HeroProduct = {
  id: string | number;
  title: string;
  packages: string;
  image: string | null;
};

const designSlides: HeroProduct[] = [
  { id: "design-1", title: "تصميم العبوة ١", packages: "", image: null },
  { id: "design-2", title: "تصميم العبوة ٢", packages: "", image: null },
  { id: "design-3", title: "تصميم العبوة ٣", packages: "", image: null },
];

export default function Hero({ title, description, products }: {
  title: string;
  description: string;
  products: HeroProduct[];
}) {
  const root = useRef<HTMLElement>(null);
  const slides = (products.length ? products : designSlides).slice(0, 3);
  const visuals = slides.map((product, index) => heroProductMedia(product.image, index));

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      const heading = element.querySelector("[data-hero-heading]");
      const copy = element.querySelector("[data-hero-copy]");
      const actions = element.querySelectorAll("[data-hero-button]");
      if (heading) intro.fromTo(heading, {
        yPercent: 110, rotation: -3, transformOrigin: "right bottom",
      }, { yPercent: 0, rotation: 0, duration: 0.85, clearProps: "transform" }, 0);
      if (copy) intro.fromTo(copy, {
        yPercent: 105, opacity: 0.35,
      }, { yPercent: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" }, 0.22);
      if (actions.length) intro.fromTo(actions, {
        y: 12, opacity: 0, scale: 0.97,
      }, {
        y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.09,
        clearProps: "transform,opacity",
      }, 0.42);
    });
    return () => {
      media.revert();
    };
  }, []);

  return (
    <header className="header" ref={root}>
      {slides[0].image && <link rel="preload" as="image" href={slides[0].image} fetchPriority="high" />}
      {!slides[0].image && <link rel="preload" as="fetch" href={heroModels[0].model} crossOrigin="anonymous" />}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5">
            <div className="txt_box">
              {title && <h1 className="title text-white fw-600 fsz-60">
                <span className={styles.mask}><span data-hero-heading="">{title}</span></span>
              </h1>}
              {description && <div className="p text-white col-lg-9 mt-2 fsz-18">
                <span className={styles.mask}><span data-hero-copy="">{description}</span></span>
              </div>}
              <div className="butns d-flex gap-3 mt-4">
                <a href="/products" className="butn secondary_butn" data-hero-button=""><span>تسوّق الآن</span></a>
                <a href="#categories" className="butn white_border_butn" data-hero-button=""><span>تصفّح التصنيفات</span></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img src="/images/hero_shadow.png" className="shadowImg" alt="" />
      <div className="hero-stage" id="heroStage">
        {[false, true].map((front) => (
          <div key={String(front)} className={`vec-layer hero-initial-vectors${front ? " vec-front" : ""}`} aria-hidden="true">
            {heroInitialVectors.filter((vector) => vector.front === front).map((vector) => (
              <img key={vector.src} className="vec" src={vector.src} alt="" loading="eager" decoding="async"
                style={{ left: `${vector.x}%`, top: `${vector.y}%`, width: `${vector.width}%`, transform: "translate(-50%, -50%)" }} />
            ))}
          </div>
        ))}
        <div className="vec-layer" id="vecBack" />
        <div className="hero-can">
          <div className="hero-can-inner">
            {slides.map((product, index) => visuals[index].type === "image" ? (
              <img key={product.id} className={`can-mv${index === 0 ? " active" : ""}`}
                data-i={index} src={visuals[index].src} alt={product.title} fetchPriority={index === 0 ? "high" : "low"} />
            ) : (
              <model-viewer key={product.id} className={`can-mv${index === 0 ? " active" : ""}`}
                data-i={index} src={visuals[index].src} alt={product.title}
                environment-image="neutral" exposure="1.3" shadow-intensity="0"
                interaction-prompt="none" disable-zoom disable-pan
                loading={index === 0 ? "eager" : "auto"}
                camera-orbit="0deg 90deg 100%" field-of-view="30deg">
                <span slot="poster" />
              </model-viewer>
            ))}
          </div>
        </div>
        <div className="vec-layer vec-front" id="vecFront" />
        <div className="hero-cards">
          {slides.map((product, index) => (
            <button type="button" className={`prod-card${index === 0 ? " active" : ""}`}
              data-i={index} key={product.id}>
              {visuals[index].type === "image" ? (
                <img src={visuals[index].src} alt="" />
              ) : (
                <model-viewer className="hero-card-model" src={visuals[index].src}
                  environment-image="neutral" exposure="1.3" shadow-intensity="0"
                  interaction-prompt="none" disable-zoom disable-pan loading="eager"
                  camera-orbit="0deg 90deg 125%" field-of-view="30deg" aria-hidden="true" tabIndex={-1}>
                  <span slot="poster" />
                </model-viewer>
              )}
              <b>{product.title}</b>
              {product.packages && <small>{product.packages}</small>}
            </button>
          ))}
        </div>
        {slides.length > 1 && <div className="hero-arrows">
          <button type="button" className="hero-arrow" id="heroPrev" aria-label="السابق">→</button>
          <button type="button" className="hero-arrow" id="heroNext" aria-label="التالي">←</button>
        </div>}
      </div>
    </header>
  );
}
