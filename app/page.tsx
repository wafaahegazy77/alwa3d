import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { ApiProductCard } from "@/components/ApiProductGrid";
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

const FEATURE_POSITIONS = [
  { left: "72.8%", top: "16.1%", rotation: "3deg" },
  { left: "27.5%", top: "39.7%", rotation: "-3deg" },
  { left: "73.0%", top: "53.7%", rotation: "3deg" },
  { left: "27.8%", top: "67.4%", rotation: "-2deg" },
] as const;

const FEATURE_FALLBACK_ITEMS: ApiPageItem[] = [
  { id: "quality", title: "جودة مختارة", description: "منتجات منتقاة بعناية من الأعشاب والبهارات والحبوب والبذور." },
  { id: "packages", title: "عبوات تناسبك", description: "أحجام متعددة لكل منتج، من العبوة الصغيرة حتى الكميات الكبيرة." },
  { id: "delivery", title: "توصيل لجميع المدن", description: "نوصل طلبك إلى باب بيتك في كل مدن المملكة بسرعة وأمان." },
  { id: "payment", title: "دفع إلكتروني آمن", description: "ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay." },
];

const HERO_FALLBACKS = [
  { model: "/images/modals/hero-prod-1.glb", image: "/images/hero-prod-1.png" },
  { model: "/images/modals/hero-prod-2.glb", image: "/images/hero-prod-2.png" },
  { model: "/images/modals/hero-prod-3.glb", image: "/images/hero-prod-3.png" },
] as const;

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

function itemIcon(item: ApiPageItem, index: number) {
  const image = productImageUrl(item.image);
  if (image) return <img src={image} className="icon" alt="" />;

  if (item.icon && /^(https?:|\/)/i.test(item.icon)) {
    return <img src={productImageUrl(item.icon) || item.icon} className="icon" alt="" />;
  }

  if (item.icon) return <i className={item.icon} aria-hidden="true" />;

  // Keep an icon for layout when the CMS item has no image or icon value.
  const iconIndex = (index % 4) + 1;
  return <img src={`/images/icons/features-${iconIndex}.svg`} className="icon" alt="" />;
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
        <header className="header">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="txt_box">
                  {!!pageTitle(heroPage) && (
                    <h1 className="title text-white fw-600 fsz-60 gsap-reveal text-focus-in">
                      {pageTitle(heroPage)}
                    </h1>
                  )}
                  {!!pageDescription(heroPage) && (
                    <div className="p text-white col-lg-9 mt-2 fsz-18 gsap-reveal fadeInUp">
                      {pageDescription(heroPage)}
                    </div>
                  )}
                  <div className="butns d-flex gap-3 mt-4">
                    <a href="/products" className="butn secondary_butn gsap-reveal fadeInUp">
                      <span>تسوّق الآن</span>
                    </a>
                    <a href="#categories" className="butn white_border_butn gsap-reveal fadeInUp" data-gsap-delay=".2s">
                      <span>تصفّح التصنيفات</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <img src="/images/hero_shadow.png" className="shadowImg" alt="" />
          {heroProducts.length > 0 && (
            <div className="hero-stage" id="heroStage">
              <div className="vec-layer" id="vecBack"></div>
              <div className="hero-can">
                <div className="hero-can-inner">
                  {heroProducts.map((product, index) => {
                    const image = productImageUrl(product.image);
                    const fallback = HERO_FALLBACKS[index % HERO_FALLBACKS.length];
                    return image ? (
                      <img
                        key={product.id}
                        className={`can-mv${index === 0 ? " active" : ""}`}
                        data-i={index}
                        src={image}
                        alt={product.title}
                      />
                    ) : (
                      <model-viewer
                        key={product.id}
                        className={`can-mv${index === 0 ? " active" : ""}`}
                        data-i={index}
                        src={fallback.model}
                        alt={product.title}
                        environment-image="neutral"
                        exposure="1.3"
                        shadow-intensity="0"
                        interaction-prompt="none"
                        disable-zoom
                        disable-pan
                        camera-orbit="0deg 90deg 100%"
                        field-of-view="30deg"
                      />
                    );
                  })}
                </div>
              </div>
              <div className="vec-layer vec-front" id="vecFront"></div>
              <div className="hero-cards">
                {heroProducts.map((product, index) => {
                  const image = productImageUrl(product.image);
                  const fallback = HERO_FALLBACKS[index % HERO_FALLBACKS.length];
                  return (
                    <div className={`prod-card${index === 0 ? " active" : ""}`} data-i={index} key={product.id}>
                      <img src={image || fallback.image} alt="" />
                      <b>{product.title}</b>
                      {!!productPackageNames(product) && <small>{productPackageNames(product)}</small>}
                    </div>
                  );
                })}
              </div>
              {heroProducts.length > 1 && (
                <div className="hero-arrows">
                  <button className="hero-arrow" id="heroPrev" aria-label="السابق">→</button>
                  <button className="hero-arrow" id="heroNext" aria-label="التالي">←</button>
                </div>
              )}
            </div>
          )}
        </header>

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

        <section className="features_sec seq section" data-seq="">
          <svg className="path-bg" viewBox="0 0 1312 2716" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path data-line="" stroke="#EBEDEC" strokeWidth="22" strokeLinecap="round" d="M106.349 15.0012C106.349 15.0012 1008.29 1287.85 1257.01 894.501C1332.33 775.371 1286.94 572.607 1236.93 434.001C1172.86 256.423 784.857 231.754 642.386 308.694C499.34 385.945 434.144 575.869 380.368 759.61C248.645 1209.68 417.38 1430.98 780.396 1577.8C1035.41 1680.94 1294.37 1630.52 1236.93 1839.42C1088.55 2378.99 -200.612 1893.04 46.3451 2372.09C141.314 2556.31 408.87 2701 408.87 2701"></path>
          </svg>
          {featureItems.map((item, index) => {
            const position = FEATURE_POSITIONS[index] ?? {
              left: index % 2 === 0 ? "72%" : "28%",
              top: `${Math.min(16 + index * 14, 88)}%`,
              rotation: index % 2 === 0 ? "3deg" : "-3deg",
            };
            const title = itemTitle(item);
            const description = itemDescription(item);
            return (
              <div
                data-card=""
                className="card"
                key={item.id ?? `${title}-${index}`}
                style={{ left: position.left, top: position.top, "--rot": position.rotation }}
              >
                <span className="card-dot">{itemIcon(item, index)}</span>
                {!!title && <h3>{title}</h3>}
                {!!description && <p>{description}</p>}
              </div>
            );
          })}
          <img className="jar" data-jar="" src={featuresJar} alt="" />
          <div className="final-anchor" data-final=""></div>
          <img src="/images/features_foot.png" className="foot_img" alt="" />
        </section>

        <section className="products_sec section bg_light" data-products-section="">
          <div className="container">
            <div className="sec_head d-flex align-items-center justify-content-between mb-5">
              <div className="text-content">
                <h2 className="title fw-700 color_primary fsz-45 title-word-reveal">كل المنتجات</h2>
                <p className="p fsz-16 gsap-reveal fadeInUp">مرّر على أي منتج لمعاينته، واضغط عليه لعرضه في المعرض.</p>
              </div>
              <nav className="filters gsap-reveal text-focus-in" aria-label="تصفية المنتجات">
                <button className="pill is-active" data-filter="all">الكل</button>
                {productCategories.map((category) => (
                  <button className="pill" data-filter={String(category.id)} key={category.id}>{category.title}</button>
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

        {!!offers?.length && <section className="productsCards_sec section bg_light"><div className="container"><h2 className="section_title mb-4">عروض المنتجات</h2><div className="row g-3">
          {[...new Map(offers.map(offer => [offer.id, offer])).values()].map(offer => <div className="col-lg-3 col-md-6" key={offer.id}><ApiProductCard product={offer}/></div>)}
        </div></div></section>}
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
