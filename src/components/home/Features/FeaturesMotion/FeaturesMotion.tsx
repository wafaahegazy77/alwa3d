"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useFeaturesMotion } from "../useFeaturesMotion";
import { featureHeight } from "../featuresMotionMath.mjs";
import styles from "../Features.module.scss";

export default function FeaturesMotion({ children, count }: { children: ReactNode; count: number }) {
  const section = useRef<HTMLElement>(null);
  useFeaturesMotion(section, count);
  return (
    <section
      ref={section}
      className={styles.section}
      style={{ "--feature-height": featureHeight(count) } as CSSProperties}
      aria-label="مميزات المتجر"
    >
      {children}
    </section>
  );
}
