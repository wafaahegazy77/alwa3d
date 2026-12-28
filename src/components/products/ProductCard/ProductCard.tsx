import { DEFAULT_PRODUCT_IMAGE_URL, productImageUrl, type ApiProduct } from "@/lib/api/server";
import { formatPrice } from "@/lib/utils/price";
import WishlistButton from "../WishlistButton/WishlistButton";
import styles from "./ProductCard.module.scss";

export default function ProductCard({ product }: { product: ApiProduct }) {
  const price = product.starting_price ?? product.packages?.[0]?.price;
  const oldPrice = product.starting_old_price ?? product.packages?.[0]?.price_before_discount;
  const image = productImageUrl(product.image) || DEFAULT_PRODUCT_IMAGE_URL;
  const packageNames = product.packages?.map((item) => item.title).join(" · ");
  const category = [product.main_category?.title, product.sub_category?.title].filter(Boolean).join(" · ");
  const href = `/products/${product.id}`;

  return (
    <article className={styles.card} data-motion="product" data-product-card="" data-product-id={product.id}>
      <div className={styles.media} data-product-media="">
        <a href={href} aria-label={`عرض ${product.title}`} data-product-photo="">
          <img src={image} className="secImg" alt={product.title} loading="lazy" decoding="async" />
        </a>
        <WishlistButton productId={product.id} />
        {!!product.discount_percent && (
          <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم {product.discount_percent}%</span>
        )}
      </div>
      <div className={`card-body ${styles.body}`}>
        {category && <p className="color_secondary fsz-14">{category}</p>}
        <h3 className={`fsz-25 fw-600 mt-2 mb-2 ${styles.title}`}><a href={href}>{product.title}</a></h3>
        {(product.rating_avg != null || product.reviews_count != null) && (
          <p className={`text-dark ${styles.rating}`}>
            <i className="fa-solid fa-star" aria-hidden="true"></i>{" "}
            <b>{product.rating_avg?.toFixed(1) ?? "—"}</b>{" "}
            <small>({product.reviews_count ?? 0})</small>
          </p>
        )}
        {price != null && (
          <div className="d-flex align-items-end flex-wrap mt-3">
            <span className="fsz-14 color-gray2">يبدأ من</span>{" "}
            <span className={`fw-600 mx-2 ${styles.price}`}>{formatPrice(price)} ر.س</span>{" "}
            {oldPrice != null && <del>{formatPrice(oldPrice)} ر.س</del>}
          </div>
        )}
        {packageNames && <p className="mt-3">{packageNames}</p>}
        <div className={styles.action}>
          <a href={href} className="butn primary_border_butn w-100 radius-10" aria-label={`عرض تفاصيل ${product.title}`}>
            <span>عرض التفاصيل</span>
          </a>
        </div>
      </div>
    </article>
  );
}

