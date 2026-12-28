import type { ApiContentPage } from "@/lib/api/types";
import { aboutIcon } from "../utils/aboutIcons";
import styles from "./AboutBenefits.module.scss";

export default function AboutBenefits({ page }: { page: ApiContentPage | null }) {
  if (!page?.items?.length) return null;
  return (
    <section className={`${styles.why_us_sec} section bg_light`}>
      <div className="container">
        <div className={styles.sec_head}>
          <h2 className={`title fw-700 color_primary fsz-45`}>{page.title}</h2>
          {page.description && <p>{page.description}</p>}
        </div>
        <div className={`row ${styles.why_us_grid}`}>
          {page.items.map((item, index) => (
            <div className="col-lg-3 col-sm-6" key={item.id ?? index}>
              <article data-motion="panel" className={styles.why_us_card}>
                <div className={styles.why_us_card_top}>
                  <span className={styles.why_us_icon}><i className={aboutIcon(item.icon)} /></span>
                </div>
                <div className={styles.why_us_card_content}><h3>{item.title}</h3><p>{item.description}</p></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
