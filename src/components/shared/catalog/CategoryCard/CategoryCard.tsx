import type { ApiCategory } from "@/lib/api/types";
import styles from "./CategoryCard.module.scss";

export default function CategoryCard({ category, image }: { category: ApiCategory; image: string }) {
  return (
    <div className={styles.card} data-motion="category" data-category-card="">
      <div className={styles.panel} data-category-panel="" />
      <div className={styles.jar} data-category-jar="">
        <img src={image} alt="" loading="lazy" decoding="async" />
      </div>
      <div className={styles.content} data-category-text="">
        <p className="fsz-14 mb-2">{category.products_count ?? 0} منتج</p>
        <h3 className="fw-600 text-white fsz-30 mb-3">{category.title}</h3>
        <a href={`/products?main_category_ids=${category.id}`} className="butn white_border_butn mx-auto"
          aria-label={`تصفّح منتجات ${category.title}`}>
          <span>تصفّح المنتجات</span>
        </a>
      </div>
    </div>
  );
}
