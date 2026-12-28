import type { ApiContentPage } from "@/lib/api/types";
import Odometer from "@/components/shared/ui/Odometer/Odometer";
import { aboutIcon } from "../utils/aboutIcons";
import styles from "./AboutStats.module.scss";

export default function AboutStats({ page }: { page: ApiContentPage | null }) {
  if (!page?.items?.length) return null;
  return (
    <section className={`${styles.about_stats} section`}>
      <div className="container">
        <div className={styles.stats_grid}>
          {page.items.map((item, index) => (
            <div data-motion="metric" className={styles.stat_item} key={item.id ?? index}>
              <div data-motion-part="icon" className={styles.stat_top}>
                <div className={styles.stat_icon}><i className={aboutIcon(item.icon)} /></div>
              </div>
              <div className={styles.stat_number_wrap}>
                <Odometer className={styles.stat_number} value={String(item.number ?? item.value ?? "")} />
              </div>
              <h3 className={styles.stat_title}>{item.description || item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
