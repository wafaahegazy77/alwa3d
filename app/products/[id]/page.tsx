import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { WishlistButton } from "@/components/WishlistProvider";
import ProductReviews from "@/components/ProductReviews";
import ApiProductGrid from "@/components/ApiProductGrid";
import AddToCartButton from "@/components/AddToCartButton";
import { getProduct, getProductReviews, getSimilarProducts, productImageUrl } from "@/lib/api/server";

type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product ? `${product.title} | الوعد` : "المنتج | الوعد" };
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("ar-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

export default async function ApiProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const cookieStore = await cookies();
  const product = await getProduct(id, cookieStore.get("alwaad_access_token")?.value);
  if (!product) notFound();
  const isLoggedIn = Boolean(cookieStore.get("alwaad_access_token")?.value);
  const [reviews, similar] = await Promise.all([getProductReviews(product.id), getSimilarProducts(product.id)]);

  const image = productImageUrl(product.image);
  const selectedPackage = product.packages?.find((item) => item.package_id === product.default_package_id) ?? product.packages?.[0];

  return (
    <SiteShell nav="solid">
      <main>
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="/" className="mx-3">الرئيسية</a>{" "}/{" "}
              <a href="/products" className="mx-3">المنتجات</a>{" "}/{" "}
              <span className="mx-3 color_secondary">{product.title}</span>
            </div>
          </div>
        </section>

        <section className="prod_det_pg section bg_light pt-5">
          <div className="container">
            <div className="row align-items-center0 g-4">
              <div className="col-lg-6">
                <div className="product_imgs">
                  <div className="swiper gallery-top">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide">
                        {image ? (
                          <a href={image} data-fancybox="product-gallery">
                            <img src={image} alt={product.title} className="main_product_img" />
                          </a>
                        ) : <div className="main_product_img" />}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="data_box my-4">
                  <div className="product_breadcrumb fsz-13 px-3">
                    <span className="breadcrumb_dot"></span>{" "}
                    {product.main_category?.title ?? "المنتجات"}
                    {product.sub_category?.title && <> <span>-</span> {product.sub_category.title}</>}
                  </div>
                  <h1 className="product_title fsz-35 mt-3 mb-3">{product.title}</h1>
                  {(product.description || product.content) && <p className="product_description fsz-15">{product.description || product.content}</p>}
                  <div className="product_meta_row">
                    {product.sku && <span className="prod_sku fsz-14">الكود: <b>{product.sku}</b></span>}
                    {product.origin && <><b>-</b><span className="prod_sku fsz-14">بلد المنشأ: <b>{product.origin}</b></span></>}
                    {product.rating_avg != null && (
                      <div className="product_rating fsz-15">
                        <span>{product.rating_avg.toFixed(1)}</span>{" "}
                        <i className="fa-solid fa-star"></i>{" "}
                        <span className="rating_count fsz-14">({product.reviews_count ?? 0} تقييم)</span>
                      </div>
                    )}
                  </div>
                  <div className="bg-white radius-25 py-4 px-4">
                    {selectedPackage && (
                      <div className="product_price_row">
                        <div className="product_price">
                          <span className="current_price fsz-30" data-product-current-price="">{formatPrice(selectedPackage.price)}</span>{" "}
                          <span className="currency fsz-25">ر.س</span>{" "}
                          <del className="old_price fsz-20" data-product-old-price="" hidden={selectedPackage.price_before_discount == null}>{selectedPackage.price_before_discount != null ? `${formatPrice(selectedPackage.price_before_discount)} ر.س` : ""}</del>
                        </div>
                        <span className="discount_badge fsz-13" data-product-discount="" hidden={!selectedPackage.discount_percent}>{selectedPackage.discount_percent ? `خصم ${selectedPackage.discount_percent}%` : ""}</span>
                      </div>
                    )}
                    {product.packages && product.packages.length > 0 && (
                      <div className="package_section">
                        <h6 className="package_title fsz-17">العبوات المتاحة</h6>
                        <div className="package_choices">
                          {product.packages.map((item) => (
                            <label className="package_choice" key={item.package_id}>
                              <input type="radio" name="product_package" value={item.package_id} data-product-package="" data-package-id={item.package_id} data-price={item.price} data-old-price={item.price_before_discount ?? ""} data-discount={item.discount_percent ?? ""} defaultChecked={item.package_id === selectedPackage?.package_id} />
                              <span className="package_choice_content">
                                <strong>{item.title}</strong>{" "}
                                <span>{formatPrice(item.price)} ر.س</span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="product_actions">
                      <WishlistButton productId={product.id} className="product_icon_btn fav_butn" />
                      {selectedPackage && product.is_available !== false && <AddToCartButton productId={product.id} packageId={selectedPackage.package_id} loggedIn={isLoggedIn}/> }
                      {(!selectedPackage || product.is_available === false) && <p role="status">المنتج غير متاح للشراء حاليًا.</p>}
                      <p className="product_cart_message" id="productCartMessage" aria-live="polite" hidden></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {(product.description || product.content) && (
              <div className="prod_data_row row g-4 py-4 my-0">
                <h3 className="section_title fsz-35 fw-500 mb-4">وصف المنتج</h3>
                <div className="col-md-12">
                  <div className="prod_about bg-white radius-25 py-4 px-4">
                    <p className="fsz-15">{product.description || product.content}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        <ProductReviews productId={product.id} loggedIn={isLoggedIn} canReview={product.can_review} initial={reviews} />
        {!!similar?.length && <section className="productsCards_sec section"><div className="container"><h2 className="section_title mb-4">منتجات مشابهة</h2><ApiProductGrid products={similar}/></div></section>}
      </main>
    </SiteShell>
  );
}
