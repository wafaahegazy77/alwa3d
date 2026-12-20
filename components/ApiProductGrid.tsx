import { productImageUrl, type ApiProduct } from "@/lib/api/server";

function formatPrice(value: number): string {
  return new Intl.NumberFormat("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

export function ApiProductCard({ product }: { product: ApiProduct }) {
  const price = product.starting_price ?? product.packages?.[0]?.price;
  const oldPrice = product.starting_old_price ?? product.packages?.[0]?.price_before_discount;
  const image = productImageUrl(product.image);
  const packageNames = product.packages?.map((item) => item.title).join(" · ");
  const category = [product.main_category?.title, product.sub_category?.title].filter(Boolean).join(" · ");

  return (
    <div className="prod_card" data-product-id={product.id}>
      <div className="img_box">
        <a href={`/products/${product.id}`} aria-label={`عرض ${product.title}`}>
          {image ? <img src={image} className="prodImg secImg" alt={product.title} /> : <div className="prodImg secImg" aria-hidden="true" />}
        </a>
        <a href={`/products/${product.id}`} className="fav_butn butn sm_butn white_butn" aria-label={`عرض ${product.title}`}>
          <i className="fa-light fa-heart"></i>
        </a>
        {!!product.discount_percent && (
          <span className="badge py-2 px-3 bg_secondary radius-20 text-white">خصم {product.discount_percent}%</span>
        )}
      </div>
      <div className="card-body">
        {category && <p className="categ color_secondary fsz-14">{category}</p>}
        <h4 className="title fsz-25 fw-600 mt-2 mb-2">
          <a href={`/products/${product.id}`}>{product.title}</a>
        </h4>
        {(product.rating_avg != null || product.reviews_count != null) && (
          <p className="rating text-dark">
            <i className="fa-solid fa-star"></i>{" "}
            <b>{product.rating_avg?.toFixed(1) ?? "—"}</b>{" "}
            <small>({product.reviews_count ?? 0})</small>
          </p>
        )}
        {price != null && (
          <div className="prices d-flex align-items-end mt-3">
            <span className="fsz-14 color-gray2">يبدأ من</span>{" "}
            <h5 className="price fw-600 mx-2 mb-0">{formatPrice(price)} ر.س</h5>{" "}
            {oldPrice != null && <del>{formatPrice(oldPrice)} ر.س</del>}
          </div>
        )}
        {packageNames && <p className="sizes mt-3">{packageNames}</p>}
        <a href={`/products/${product.id}`} className="butn primary_border_butn w-100 radius-10 mt-3">
          <span>عرض التفاصيل</span>
        </a>
      </div>
    </div>
  );
}

export default function ApiProductGrid({ products }: { products: ApiProduct[] }) {
  if (products.length === 0) {
    return <p className="py-5 text-center">لا توجد منتجات مطابقة.</p>;
  }

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-lg-4" key={product.id}>
          <ApiProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
