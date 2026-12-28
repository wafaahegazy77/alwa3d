import type { CSSProperties } from "react";
import FeatureIcon from "./FeatureIcon/FeatureIcon";
import type { ApiPageItem } from "@/lib/api/server";
import FeaturesMotion from "./FeaturesMotion/FeaturesMotion";
import { featurePosition } from "./featuresMotionMath.mjs";
import styles from "./Features.module.scss";

export type FeatureItem = {
  item: ApiPageItem;
  title: string;
  description: string;
};

const path = "M106.349 15.0012C106.349 15.0012 1008.29 1287.85 1257.01 894.501C1332.33 775.371 1286.94 572.607 1236.93 434.001C1172.86 256.423 784.857 231.754 642.386 308.694C499.34 385.945 434.144 575.869 380.368 759.61C248.645 1209.68 417.38 1430.98 780.396 1577.8C1035.41 1680.94 1294.37 1630.52 1236.93 1839.42C1088.55 2378.99 -200.612 1893.04 46.3451 2372.09C141.314 2556.31 408.87 2701 408.87 2701";

export default function Features({ items, jarSrc }: { items: FeatureItem[]; jarSrc: string }) {
  if (!items.length) return null;
  return (
    <FeaturesMotion count={items.length}>
      <svg className={styles.path} viewBox="0 0 1312 2716" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path data-feature-line="" stroke="#EBEDEC" strokeWidth="22" strokeLinecap="round" d={path} />
      </svg>
      {items.map(({ item, title, description }, index) => {
        const position = featurePosition(index, items.length);
        const style = {
          "--feature-left": position.left,
          "--feature-top": position.top,
          "--feature-rotation": position.rotation,
        } as CSSProperties;
        return (
          <article className={styles.card} data-feature-card="" key={item.id ?? `${title}-${index}`} style={style}>
            <span className={styles.icon}><FeatureIcon item={item} index={index} /></span>
            {!!title && <h3>{title}</h3>}
            {!!description && <p>{description}</p>}
          </article>
        );
      })}
      <img className={styles.jar} data-feature-jar="" src={jarSrc} alt="" />
      <img className={styles.foot} data-feature-foot="" src="/images/features_foot.png" alt="" />
    </FeaturesMotion>
  );
}
