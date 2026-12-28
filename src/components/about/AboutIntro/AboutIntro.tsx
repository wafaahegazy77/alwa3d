import CmsContent from "@/components/cms/CmsContent/CmsContent";
import { productImageUrl } from "@/lib/api/server";
import type { ApiContentPage } from "@/lib/api/types";
import styles from "./AboutIntro.module.scss";

export default function AboutIntro({ page }: { page: ApiContentPage | null }) {
  return (
    <section className={`${styles.about_pg} section bg_light pt-2 pb-0`}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className={`${styles.txt_box} pe-lg-5 py-0`}>
              <h1 className={`title fw-700 color_primary fsz-45`}>{page?.title || "من نحن"}</h1>
              {page?.content ? <CmsContent html={page.content} /> : <p>{page?.description || "تعذر تحميل المحتوى الآن."}</p>}
            </div>
          </div>
          <div className="col-lg-6" data-motion="panel">
            <img src={productImageUrl(page?.image) || "/images/about-1.png"} className="secImg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
