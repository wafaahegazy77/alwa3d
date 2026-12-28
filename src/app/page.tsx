import type { Metadata } from "next";
import AllProducts from "@/components/home/AllProducts/AllProducts";
import Banner from "@/components/home/Banner/Banner";
import Categories from "@/components/home/Categories/Categories";
import Features from "@/components/home/Features/Features";
import { featureItems } from "@/components/home/Features/featureItems";
import Hero from "@/components/home/Hero/Hero";
import ProductCarousel from "@/components/home/ProductCarousel/ProductCarousel";
import Reviews from "@/components/home/Reviews/Reviews";
import { heroProducts } from "@/components/home/Hero/heroProducts.mjs";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import { getCategories, getCustomerReviews, getPage, getProducts, getSettings, productDetailImageUrl } from "@/lib/api/server";
import { pageDescription, pageTitle } from "@/lib/utils/text";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const keywords = settings?.keywords?.split(",").map((keyword) => keyword.trim()).filter(Boolean);

  return {
    title: settings?.website_name ? `الرئيسية | ${settings.website_name}` : "الرئيسية | الوعد",
    description: settings?.meta_description || undefined,
    keywords: keywords?.length ? keywords : undefined,
  };
}

/** Homepage content comes from the CMS pages, category, product and review endpoints. */
export default async function HomePage() {
  const [heroPage, bannerPage, whyPage, categories, featured, bestSellers, newest, allProducts, reviews] = await Promise.all([
    getPage("hero"),
    getPage("banner"),
    getPage("why"),
    getCategories(),
    getProducts({ featured: 1, per_page: 3 }),
    getProducts({ sort: "best_selling", per_page: 8 }),
    getProducts({ sort: "newest", per_page: 8 }),
    getProducts({ per_page: 12 }),
    getCustomerReviews(),
  ]);

  return (
    <SiteShell nav="home">
      <main>
        <Hero
          title={pageTitle(heroPage) || "نكهة أصيلة من مصدرها إلى مطبخك"}
          description={pageDescription(heroPage) || "متجر الوعد يجمع لك الأعشاب والبهارات والحبوب والبذور في مكان واحد، بعبوات وأحجام تناسب البيت والاستخدام التجاري."}
          products={heroProducts(featured, bestSellers, newest).map((product) => ({
            id: product.id,
            title: product.title,
            packages: product.packages?.map((item) => item.title).filter(Boolean).join(" · ") || "",
            image: productDetailImageUrl(product.image),
          }))}
        />
        <Categories categories={categories} />
        <ProductCarousel title="الأكثر مبيعًا" description="المنتجات الأكثر طلبًا من عملائنا" reveal="unveil"
          products={bestSellers} emptyText="لا توجد منتجات للعرض الآن." />
        <Features items={featureItems(whyPage)} jarSrc="/images/jar-1.png" />
        <AllProducts products={allProducts} categories={categories} />
        <Banner page={bannerPage} />
        <ProductCarousel title="وصل حديثًا" description="أحدث ما أضفناه إلى المتجر" reveal="fold"
          products={newest} emptyText="لا توجد منتجات مضافة حديثًا." />
        <Reviews reviews={reviews} />
      </main>
    </SiteShell>
  );
}
