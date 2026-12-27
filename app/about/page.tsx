import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import CmsContent from "@/components/CmsContent";
import { getCategories, getPage, productImageUrl } from "@/lib/api/server";

export const metadata: Metadata = { title: "من نحن | الوعد" };
const icons: Record<string, string> = { Users: "fa-users", Package: "fa-box", Sprout: "fa-seedling", MapPin: "fa-location-dot", Search: "fa-magnifying-glass", Filter: "fa-filter", Truck: "fa-truck" };
const icon = (name?: string | null) => `fa-light ${icons[name || ""] || "fa-leaf"}`;

export default async function AboutPage() {
  const [about, numbers, process, why, categories] = await Promise.all([getPage("about"), getPage("numbers"), getPage("process"), getPage("why"), getCategories()]);
  const image = productImageUrl(about?.image);
  return <SiteShell nav="solid"><main>
    <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container"><div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><span className="mx-3 color_secondary">{about?.title || "من نحن"}</span></div></div></section>
    <section className="about_pg section bg_light pt-2 pb-0"><div className="container"><div className="row align-items-center"><div className="col-lg-6"><div className="txt_box pe-lg-5 py-0">
      <h1 className="title fw-700 color_primary fsz-45">{about?.title || "من نحن"}</h1>
      {about?.content ? <CmsContent html={about.content}/> : <p>{about?.description || "تعذر تحميل المحتوى الآن."}</p>}
    </div></div><div className="col-lg-6"><img src={image || "/images/about-1.png"} className="secImg" alt=""/></div></div></div></section>
    {!!numbers?.items?.length && <section className="about_stats section"><div className="container"><div className="stats_grid">{numbers.items.map((item, index) => <div className="stat_item" key={item.id ?? index}><div className="stat_top"><div className="stat_icon"><i className={icon(item.icon)}/></div></div><div className="stat_number_wrap"><span className="stat_number">{item.number ?? item.value}</span></div><h3 className="stat_title">{item.description || item.title}</h3></div>)}</div></div></section>}
    {!!categories?.length && <section className="categ_sec section"><div className="container"><h2 className="title fw-700 color_primary fsz-45 mb-4">التصنيفات</h2><div className="row g-3">{categories.map((category, index) => <div className="col-md-3" key={category.id}><div className="categ_card"><img src={productImageUrl(category.image) || `/images/categ-${index % 4 + 1}.png`} className="categImg" alt=""/><div className="content text-center pb-4"><p>{category.products_count ?? ""} منتج</p><h3 className="text-white">{category.title}</h3><a className="butn white_border_butn" href={`/products?main_category_ids=${category.id}`}>تصفح المنتجات</a></div></div></div>)}</div></div></section>}
    {!!process?.items?.length && <section className="order_journey section"><div className="container"><div className="text-content mb-5"><h2 className="title fw-700 text-white fsz-45">{process.title}</h2>{process.description && <p className="text-white">{process.description}</p>}</div><div className="journey_steps">{process.items.map((item, index) => <article className="journey_step" key={item.id ?? index}><div className="journey_visual"><div className="journey_icon"><i className={icon(item.icon)}/></div><span className="journey_number">{index + 1}</span></div><div className="journey_content"><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>}
    {!!why?.items?.length && <section className="why_us_sec section bg_light"><div className="container"><div className="sec_head"><h2 className="title fw-700 color_primary fsz-45">{why.title}</h2>{why.description && <p>{why.description}</p>}</div><div className="row why_us_grid">{why.items.map((item, index) => <div className="col-lg-3 col-sm-6" key={item.id ?? index}><article className="why_us_card"><div className="why_us_card_top"><span className="why_us_icon"><i className={icon(item.icon)}/></span></div><div className="why_us_card_content"><h3>{item.title}</h3><p>{item.description}</p></div></article></div>)}</div></div></section>}
  </main></SiteShell>;
}
