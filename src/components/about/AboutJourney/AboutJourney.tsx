import type { ApiContentPage } from "@/lib/api/types";
import { aboutIcon } from "../utils/aboutIcons";
import styles from "./AboutJourney.module.scss";

export default function AboutJourney({ page }: { page: ApiContentPage | null }) {
  if (!page?.items?.length) return null;
  return (
    <section className={`${styles.order_journey} section`}>
      <div className="container">
        <div className="text-content mb-5">
          <h2 className="title fw-700 text-white fsz-45">{page.title}</h2>
          {page.description && <p className="text-white">{page.description}</p>}
        </div>
        <div className={styles.journey_steps}>
          {page.items.map((item, index) => (
            <article data-motion="journey" className={styles.journey_step} key={item.id ?? index}>
              <div data-motion-part="icon" className={styles.journey_visual}>
                <div className={styles.journey_icon}><i className={aboutIcon(item.icon)} /></div>
                <span className={styles.journey_number}>{index + 1}</span>
              </div>
              <div data-motion-part="content" className={styles.journey_content}>
                <h3>{item.title}</h3><p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
