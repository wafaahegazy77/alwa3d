import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import AboutIntro from "@/components/about/AboutIntro/AboutIntro";
import AboutStats from "@/components/about/AboutStats/AboutStats";
import AboutJourney from "@/components/about/AboutJourney/AboutJourney";
import AboutBenefits from "@/components/about/AboutBenefits/AboutBenefits";
import CategoryCard from "@/components/shared/catalog/CategoryCard/CategoryCard";
import { categoryImage } from "@/lib/catalog/categoryImage";
import { getCategories, getPage } from "@/lib/api/server";

export const metadata: Metadata = { title: "من نحن | الوعد" };

export default async function AboutPage() {
  const [about, numbers, process, why, categories] = await Promise.all([
    getPage("about"), getPage("numbers"), getPage("process"), getPage("why"), getCategories(),
  ]);

  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: about?.title || "من نحن" }]} />
        <AboutIntro page={about} />
        <AboutStats page={numbers} />
        {!!categories?.length && (
          <section className="section">
            <div className="container">
              <h2 className="title fw-700 color_primary fsz-45 mb-4">التصنيفات</h2>
              <div className="row g-3">
                {categories.map((category, index) => (
                  <div className="col-md-3" key={category.id}>
                    <CategoryCard category={category} image={categoryImage(category, index)} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        <AboutJourney page={process} />
        <AboutBenefits page={why} />
      </main>
    </SiteShell>
  );
}
