import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CmsContent from "@/components/cms/CmsContent/CmsContent";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import styles from "@/components/products/details/styles/ProductDetails.module.scss";
import ProductGallery from "@/components/products/details/ProductGallery/ProductGallery";
import PurchaseBox from "@/components/products/details/PurchaseBox/PurchaseBox";
import ProductGrid from "@/components/products/ProductGrid/ProductGrid";
import ProductReviews from "@/components/products/reviews/ProductReviews/ProductReviews";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import { DEFAULT_PRODUCT_IMAGE_URL, getProduct, getProductReviews, getSimilarProducts, productGalleryUrls } from "@/lib/api/server";
import { getSessionToken } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";
import { formatPrice } from "@/lib/utils/price";
import { plainText } from "@/lib/utils/text";

type ProductPageProps = { params: Promise<{ id: string }> };
const cx = scoped(styles);

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct((await params).id, await getSessionToken());
  return product
    ? { title: `${product.title} | الوعد`, description: plainText(product.description) || undefined }
    : { title: "المنتج | الوعد" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const token = await getSessionToken();
  // Reviews and similar products only need the id, so nothing waits for the product.
  const [product, reviews, similar] = await Promise.all([getProduct(id, token), getProductReviews(Number(id)), getSimilarProducts(Number(id))]);
  if (!product) notFound();

  const gallery = productGalleryUrls(product);
  const summary = plainText(product.description || product.content);
  const facts = [
    product.sku && { label: "الكود", value: product.sku },
    product.origin && { label: "بلد المنشأ", value: product.origin },
  ].filter((fact) => !!fact);

  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: "المنتجات", href: "/products" }, { label: product.title }]} />
        <section className={cx("prod_det_pg section bg_light pt-5")}>
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6"><ProductGallery images={gallery.length ? gallery : [DEFAULT_PRODUCT_IMAGE_URL]} title={product.title} /></div>
              <div className="col-lg-6">
                <div data-motion="panel" className={cx("data_box my-4")}>
                  <div className={cx("product_breadcrumb fsz-13 px-3")}>
                    <span className={cx("breadcrumb_dot")} /> {[product.main_category?.title ?? "المنتجات", product.sub_category?.title].filter(Boolean).join(" - ")}
                  </div>
                  <h1 className={cx("product_title fsz-35 mt-3 mb-3")}>{product.title}</h1>
                  {summary && <p className={cx("product_description fsz-15")}>{summary}</p>}
                  <div className={cx("product_meta_row flex-wrap")}>
                    {facts.map(({ label, value }) => <span className="fsz-14" key={label}>{label}: <b>{value}</b></span>)}
                    {product.rating_avg != null && (
                      <div className={cx("product_rating fsz-15")}>
                        <span>{product.rating_avg.toFixed(1)}</span> <i className="fa-solid fa-star" aria-hidden="true" /> <span className={cx("rating_count fsz-14")}>({product.reviews_count ?? 0} تقييم)</span>
                      </div>
                    )}
                  </div>
                  <PurchaseBox productId={product.id} defaultPackageId={product.default_package_id} available={product.is_available !== false} loggedIn={!!token}
                    packages={(product.packages ?? []).map((item) => ({ ...item, priceText: formatPrice(item.price), oldPriceText: item.price_before_discount != null ? formatPrice(item.price_before_discount) : null }))} />
                </div>
              </div>
            </div>
            {product.content && (
              <div className="py-4">
                <h2 className={cx("section_title fsz-35 fw-500 mb-4")}>وصف المنتج</h2>
                <div data-motion="legal" className="bg-white radius-25 py-4 px-4"><CmsContent html={product.content} /></div>
              </div>
            )}
          </div>
        </section>
        <ProductReviews productId={product.id} loggedIn={!!token} canReview={product.can_review} initial={reviews} />
        {!!similar?.length && <section className="section"><div className="container"><h2 className="fsz-35 fw-500 color_primary mb-4">منتجات مشابهة</h2><ProductGrid products={similar} /></div></section>}
      </main>
    </SiteShell>
  );
}
