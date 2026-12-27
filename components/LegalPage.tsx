import SiteShell from "./SiteShell";
import CmsContent from "./CmsContent";
import { getPage } from "@/lib/api/server";

export default async function LegalPage({ pageKey, fallbackTitle }: { pageKey: "privacy" | "terms"; fallbackTitle: string }) {
  const page = await getPage(pageKey);
  const title = page?.title || fallbackTitle;
  return <SiteShell nav="solid"><main>
    <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container"><div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><span className="mx-3 color_secondary">{title}</span></div></div></section>
    <section className="content_pg section bg_light pt-4"><div className="container"><div className="legal_content">
      <section className="legal_hero"><div className="legal_hero_content"><h1>{title}</h1>
        {page?.updated_at_label && <div className="legal_meta"><span><i className="fa-light fa-calendar-days"/> آخر تحديث</span><time dateTime={page.updated_at || undefined}>{page.updated_at_label}</time></div>}
      </div><div className="legal_hero_visual" aria-hidden="true"><div className="legal_visual_card"><span className="legal_visual_icon"><i className="fa-light fa-scale-balanced"/></span><span className="legal_visual_caption">الوعد</span><strong>{title}</strong></div></div></section>
      <div className="legal_layout"><div className="legal_document legal_section"><div className="legal_section_body">
        {page?.content ? <CmsContent html={page.content}/> : <p role="status">تعذر تحميل محتوى الصفحة الآن.</p>}
      </div></div></div>
    </div></div></section>
  </main></SiteShell>;
}
