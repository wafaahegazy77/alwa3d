import SiteShell from "@/components/layout/SiteShell/SiteShell";
import CmsContent from "../CmsContent/CmsContent";
import { getPage } from "@/lib/api/server";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { scoped } from "@/lib/utils/cx";
import styles from "./LegalPage.module.scss";

const cx = scoped(styles);

export default async function LegalPage({ pageKey, fallbackTitle }: { pageKey: "privacy" | "terms"; fallbackTitle: string }) {
  const page = await getPage(pageKey);
  const title = page?.title || fallbackTitle;
  return <SiteShell nav="solid"><main>
    <Breadcrumb items={[{ label: title }]} />
    <section className={cx("content_pg section bg_light pt-4")}><div className="container"><div className={cx("legal_content")}>
      <section className={cx("legal_hero")}><div className={cx("legal_hero_content")}><h1>{title}</h1>
        {page?.updated_at_label && <div className={cx("legal_meta")}><span><i className="fa-light fa-calendar-days"/> آخر تحديث</span><time dateTime={page.updated_at || undefined}>{page.updated_at_label}</time></div>}
      </div><div className={cx("legal_hero_visual")} aria-hidden="true"><div className={cx("legal_visual_card")}><span className={cx("legal_visual_icon")}><i className="fa-light fa-scale-balanced"/></span><span className={cx("legal_visual_caption")}>الوعد</span><strong>{title}</strong></div></div></section>
      <div className={cx("legal_layout")}><div data-motion="legal" className={cx("legal_document legal_section")}><div className={cx("legal_section_body")}>
        {page?.content ? <CmsContent html={page.content}/> : page ? <p>لم يُنشر محتوى هذه الصفحة بعد.</p> : <LoadError title="تعذر تحميل محتوى الصفحة" retryHref={pageKey === "privacy" ? "/policy" : "/terms"} />}
      </div></div></div>
    </div></div></section>
  </main></SiteShell>;
}
