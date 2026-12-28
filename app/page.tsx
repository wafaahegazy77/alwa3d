import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { ApiProductCard } from "@/components/ApiProductGrid";
import Features from "@/components/home/Features/Features";
import Hero from "@/components/home/Hero/Hero";
import {
  getCategories,
  getCustomerReviews,
  getPage,
  getOffers,
  getProducts,
  getSettings,
  DEFAULT_PRODUCT_IMAGE_URL,
  DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL,
  productImageUrl,
  type ApiContentPage,
  type ApiPageItem,
  type ApiProduct,
} from "@/lib/api/server";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const keywords = settings?.keywords?.split(",").map((keyword) => keyword.trim()).filter(Boolean);

  return {
    title: settings?.website_name ? `الرئيسية | ${settings.website_name}` : "الرئيسية | الوعد",
    description: settings?.meta_description || undefined,
    keywords: keywords?.length ? keywords : undefined,
  };
}

const FEATURE_FALLBACK_ITEMS: ApiPageItem[] = [
  { id: "quality", title: "جودة مختارة", description: "منتجات منتقاة بعناية من الأعشاب والبهارات والحبوب والبذور." },
  { id: "packages", title: "عبوات تناسبك", description: "أحجام متعددة لكل منتج، من العبوة الصغيرة حتى الكميات الكبيرة." },
  { id: "delivery", title: "توصيل لجميع المدن", description: "نوصل طلبك إلى باب بيتك في كل مدن المملكة بسرعة وأمان." },
  { id: "payment", title: "دفع إلكتروني آمن", description: "ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay." },
];

function plainText(value?: string | null): string {
  return (value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function pageTitle(page: ApiContentPage | null): string {
  return plainText(page?.title || page?.name);
}

function pageDescription(page: ApiContentPage | null): string {
  return plainText(page?.description || page?.content);
}

function itemTitle(item: ApiPageItem): string {
  return plainText(item.title || item.name || item.label);
}

function itemDescription(item: ApiPageItem): string {
  return plainText(item.description || item.body || item.text || item.content);
}

function productPrice(product: ApiProduct): number | null {
  return product.starting_price ?? product.packages?.[0]?.price ?? null;
}

function productPackageNames(product: ApiProduct): string {
  return product.packages?.map((item) => item.title).filter(Boolean).join(" · ") || "";
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("ar-SA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Homepage content is sourced from the matching Apidog endpoints. */
export default async function HomePage() {
  const [heroPage, bannerPage, whyPage, categories, bestSellerProducts, recentProducts, allProducts, reviews, offers] = await Promise.all([
    getPage("hero"),
    getPage("banner"),
    getPage("why"),
    getCategories(),
    getProducts({ featured: 1, sort: "best_selling", per_page: 8 }),
    getProducts({ sort: "newest", per_page: 8 }),
    getProducts({ per_page: 12 }),
    getCustomerReviews(),
    getOffers(),
  ]);

  const homeCategories = categories ?? [];
  const heroProducts = bestSellerProducts?.slice(0, 3) ?? [];
  const whyItems = whyPage?.items ?? [];
  const featureItems = whyItems.length > 0 ? whyItems : FEATURE_FALLBACK_ITEMS;
  const productCategories = categories ?? [];
  const reviewItems = reviews ?? [];
  const reviewAverage = reviewItems.length
    ? reviewItems.reduce((total, review) => total + review.rating, 0) / reviewItems.length
    : null;
  const bannerImage = productImageUrl(bannerPage?.image);
  const bannerMedia = productImageUrl(bannerPage?.media_url) || bannerImage;
  const bannerPoster = productImageUrl(bannerPage?.poster_url) || bannerImage || undefined;
  const bannerIsVideo = !!bannerMedia && (
    /video/i.test(bannerPage?.media_type ?? "") || /\.(mp4|webm|mov)(?:[?#]|$)/i.test(bannerMedia)
  );
  const bannerVideo = bannerIsVideo ? bannerMedia : "/images/banner.mp4";
  const featuresJar = "/images/jar-1.png";

  return (
    <SiteShell nav="home">
      <main>
        <Hero
          title={pageTitle(heroPage) || "نكهة أصيلة من مصدرها إلى مطبخك"}
          description={pageDescription(heroPage) || "متجر الوعد يجمع لك الأعشاب والبهارات والحبوب والبذور في مكان واحد، بعبوات وأحجام تناسب البيت والاستخدام التجاري."}
          products={heroProducts.map((product) => ({
            id: product.id,
            title: product.title,
            packages: productPackageNames(product),
            image: productImageUrl(product.image?.detail?.webp || product.image?.detail?.src || product.image),
          }))}
        />

        <section className="categ_sec section" id="categories">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">تسوّق حسب التصنيف</h2>
                <p className="p fsz-16 gsap-reveal fadeInUp">اختر القسم وتصفّح منتجاته مباشرة.</p>
              </div>
              <div className="arrows gsap-reveal text-focus-in">
                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            <div className="swiper-container categ_swiper gsap-reveal text-focus-in">
              <div className="swiper-wrapper">
                {categories === null ? (
                  <div className="swiper-slide"><p className="text-center">تعذر تحميل التصنيفات الآن.</p></div>
                ) : homeCategories.length === 0 ? (
                  <div className="swiper-slide"><p className="text-center">لا توجد تصنيفات متاحة حاليًا.</p></div>
                ) : homeCategories.map((category, index) => {
                  const image = productImageUrl(category.image) || `/images/categ-${(index % 4) + 1}.png`;
                  return (
                    <div className="swiper-slide" key={category.id}>
                      <div className="categ_card">
                        <img src={image} className="categImg" alt={category.title} />
                        <div className="content text-center pb-4">
                          <p className="prodNum fsz-14 text-white-50 mb-2">{category.products_count ?? 0} منتج</p>
                          <h5 className="title fw-600 text-white fsz-30 mb-3">{category.title}</h5>
                          <a href={`/products?main_category_ids=${category.id}`} className="butn white_border_butn mx-auto">
                            <span>تصفّح المنتجات</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="productsCards_sec best_seller_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">الأكثر مبيعًا</h2>
                <p className="p fsz-16 gsap-reveal fadeInUp">المنتجات الأكثر طلبًا من عملائنا</p>
              </div>
              <div className="arrows gsap-reveal text-focus-in">
                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            <div className="swiper-container prods_swiper gsap-reveal fadeInUp" data-gsap-duration="1.8s">
              <div className="swiper-wrapper">
                {bestSellerProducts === null ? (
                  <div className="swiper-slide"><p className="text-center">تعذر تحميل المنتجات الآن.</p></div>
                ) : bestSellerProducts.length === 0 ? (
                  <div className="swiper-slide"><p className="text-center">لا توجد منتجات للعرض الآن.</p></div>
                ) : bestSellerProducts.map((product) => (
                  <div className="swiper-slide" key={product.id}><ApiProductCard product={product} /></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Features items={featureItems.map((item) => ({ item, title: itemTitle(item), description: itemDescription(item) }))} jarSrc={featuresJar} />

        <section className="products_sec section bg_light" data-products-section="">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">كل المنتجات</h2>
                <p className="p fsz-16 gsap-reveal fadeInUp">مرّر على أي منتج لمعاينته، واضغط عليه لعرضه في المعرض.</p>
              </div>
              <nav className="filters gsap-reveal text-focus-in" aria-label="تصفية المنتجات">
                <button type="button" className="pill is-active" data-filter="all" aria-pressed="true">الكل</button>
                {productCategories.map((category) => (
                  <button type="button" className="pill" data-filter={String(category.id)} aria-pressed="false" key={category.id}>{category.title}</button>
                ))}
              </nav>
            </div>
            <div className="list" data-list="">
              {allProducts === null ? (
                <p className="py-5 text-center" role="status">تعذر تحميل المنتجات الآن.</p>
              ) : allProducts.length === 0 ? (
                <p className="py-5 text-center">لا توجد منتجات للعرض الآن.</p>
              ) : allProducts.map((product, index) => {
                const price = productPrice(product);
                const group = product.main_category?.id;
                const category = product.sub_category?.title || product.main_category?.title;
                return (
                  <a
                    className="row"
                    href={`/products/${product.id}`}
                    data-group={group != null ? String(group) : "uncategorized"}
                    data-pv={String(product.id)}
                    key={product.id}
                  >
                    <span className="num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="name">{product.title}</span>
                    <span className="cat">{category}</span>
                    <span className="price">
                      {price != null && <><small>يبدأ من</small> <b>{formatPrice(price)}</b> ر.س</>}
                    </span>
                    <span className="go"><i className="fa-regular fa-arrow-up-left"></i></span>
                  </a>
                );
              })}
              <div className="pv-stage" data-stage="" aria-hidden="true">
                {(allProducts ?? []).map((product) => {
                  const image = productImageUrl(product.image) || DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL;
                  return (
                    <div className="pv" data-pv={String(product.id)} data-tilt="0" key={product.id}>
                      <img src={image} alt="" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* {!!offers?.length && <section className="productsCards_sec section bg_light"><div className="container"><h2 className="section_title mb-4">عروض المنتجات</h2><div className="row g-3">
          {[...new Map(offers.map(offer => [offer.id, offer])).values()].map(offer => <div className="col-lg-3 col-md-6" key={offer.id}><ApiProductCard product={offer}/></div>)}
        </div></div></section>} */}
        <section className="banner_sec section">
          <div className="container">
            <div className="col-lg-5">
              <div className="txt_box">
                {!!pageTitle(bannerPage) && (
                  <h2 className="title text-white fw-600 fsz-65 gsap-reveal text-focus-in">{pageTitle(bannerPage)}</h2>
                )}
                {!!pageDescription(bannerPage) && (
                  <div className="p text-white col-lg-9 mt-2 fsz-18 gsap-reveal fadeInUp">{pageDescription(bannerPage)}</div>
                )}
                <div className="butns d-flex gap-3 mt-4 gsap-reveal fadeInUp">
                  <a href="/products" className="butn secondary_butn"><span>تسوّق الآن</span></a>
                </div>
              </div>
            </div>
          </div>
          <video className="bg" autoPlay muted loop playsInline preload="auto" poster={bannerPoster} src={bannerVideo} />
        </section>

        <section className="productsCards_sec recent_products_sec section bg_light">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">وصل حديثًا</h2>
                <p className="p fsz-16 gsap-reveal fadeInUp">أحدث ما أضفناه إلى المتجر</p>
              </div>
              <div className="arrows gsap-reveal text-focus-in">
                <div className="swiper-button-next"></div>
                <div className="swiper-button-prev"></div>
              </div>
            </div>
            <div className="swiper-container recentProd_swiper gsap-reveal fadeInUp" data-gsap-duration="1.8s">
              <div className="swiper-wrapper">
                {recentProducts === null ? (
                  <div className="swiper-slide"><p className="text-center">تعذر تحميل المنتجات الآن.</p></div>
                ) : recentProducts.length === 0 ? (
                  <div className="swiper-slide"><p className="text-center">لا توجد منتجات مضافة حديثًا.</p></div>
                ) : recentProducts.map((product) => (
                  <div className="swiper-slide" key={product.id}><ApiProductCard product={product} /></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials_sec section" data-reviews="">
          <div className="container">
            <div className="row g-4 align-items-stretch">
              <div className="col-12 col-lg-6">
                <div className="reviews_card reviews_content_card">
                  <h2 className="reviews_title title-word-reveal">آراء عملائنا</h2>
                  <div className="reviews_mark" aria-hidden="true">
                    <i className="fa-solid fa-quote-right gsap-reveal zoomIn"></i>
                    {reviewAverage !== null && (
                      <div className="reviews_stars gsap-reveal fadeInUp" aria-label={`متوسط التقييم ${reviewAverage.toFixed(1)} من 5`}>
                        {Array.from({ length: 5 }, (_, index) => (
                          <i className={`${index + 1 <= Math.round(reviewAverage) ? "fa-solid" : "fa-regular"} fa-star`} key={index}></i>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="swiper reviews_slider gsap-reveal fadeInUp" data-reviews-slider="" aria-live="polite">
                    <div className="swiper-wrapper">
                      {reviewItems.map((review) => {
                        const avatar = productImageUrl(review.avatar);
                        return (
                          <div className="swiper-slide reviews_slide" key={review.id}>
                            <blockquote>{review.body}</blockquote>
                            <div className="reviews_author">
                              {avatar ? <img className="reviews_avatar" src={avatar} alt="" /> : <span className="reviews_avatar">{review.initial || review.name.slice(0, 1)}</span>}
                              <span className="reviews_author_name">{review.name}</span>
                            </div>
                          </div>
                        );
                      })}
                      {reviews === null && <div className="swiper-slide reviews_slide"><p role="status">تعذر تحميل آراء العملاء الآن.</p></div>}
                      {!!reviews && reviews.length === 0 && <div className="swiper-slide reviews_slide"><p>لا توجد آراء منشورة حاليًا.</p></div>}
                    </div>
                  </div>
                  {reviewItems.length > 0 && (
                    <div className="reviews_controls">
                      <button className="reviews_arrow" type="button" data-reviews-prev="" aria-label="السابق">
                        <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                      </button>
                      <div className="reviews_progress" role="progressbar" aria-label="تقدم آراء العملاء" aria-valuemin={1} aria-valuemax={reviewItems.length} aria-valuenow={1}>
                        <span data-reviews-progress=""></span>
                      </div>
                      <span className="reviews_count">
                        <b data-reviews-current="">1</b><span>/</span><span data-reviews-total="">{reviewItems.length}</span>
                      </span>
                      <button className="reviews_arrow" type="button" data-reviews-next="" aria-label="التالي">
                        <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="reviews_card reviews_image_card">
                  <video className="reviews_image secImg" autoPlay muted loop playsInline preload="auto">
                    <source src="/images/testimonials.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
