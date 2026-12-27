import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import ApiProductGrid from "@/components/ApiProductGrid";
import { getCategories, getProductFilters, getProductsView, type ProductQuery } from "@/lib/api/server";

export const metadata: Metadata = { title: "المنتجات | الوعد" };

/** Ported from products.html — markup kept 1:1 for pixel parity. */
type ProductsPageProps = { searchParams?: Promise<Record<string, string | string[] | undefined>> };

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = (await searchParams) ?? {};
  const sortParam = firstParam(params.sort);
  const sort = ["best_selling", "newest", "price_asc", "price_desc", "top_rated"].includes(sortParam ?? "")
    ? sortParam as ProductQuery["sort"]
    : "newest";
  const rawPage = Number(firstParam(params.page) || 1);
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const [productView, filters, fallbackCategories] = await Promise.all([
    getProductsView({
      sort,
      page,
      per_page: firstParam(params.per_page) ?? 30,
      q: firstParam(params.q),
      main_category_ids: Array.isArray(params.main_category_ids) ? params.main_category_ids.join(",") : firstParam(params.main_category_ids),
      sub_category_ids: Array.isArray(params.sub_category_ids) ? params.sub_category_ids.join(",") : firstParam(params.sub_category_ids),
      package_ids: Array.isArray(params.package_ids) ? params.package_ids.join(",") : firstParam(params.package_ids),
      price_min: firstParam(params.price_min),
      price_max: firstParam(params.price_max),
      rating_min: firstParam(params.rating_min),
      discounted: firstParam(params.discounted),
    }),
    getProductFilters(),
    getCategories(),
  ]);
  const products = productView?.products ?? null;
  const categories = filters?.categories ?? fallbackCategories;
  const selectedValues = (value: string | string[] | undefined) => (Array.isArray(value) ? value : value ? [value] : []).flatMap(part => part.split(","));
  const selectedMainCategories = selectedValues(params.main_category_ids);
  const selectedSubCategories = selectedValues(params.sub_category_ids);
  const selectedPackages = selectedValues(params.package_ids);
  const packageOptions = (filters?.packages ?? []).map(item => [item.id, item.title] as const);
  const queryFor = (changes: Record<string, string>) => {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (Array.isArray(value)) value.forEach(part => query.append(key, part));
      else if (value !== undefined) query.set(key, value);
    }
    for (const [key, value] of Object.entries(changes)) query.set(key, value);
    return `/products?${query}`;
  };
  const hiddenParams = (excluded: string[]) => Object.entries(params).flatMap(([key, value]) => excluded.includes(key) || value === undefined ? [] : (Array.isArray(value) ? value : [value]).map((part, index) => <input key={`${key}-${index}`} type="hidden" name={key} value={part}/>));

  return (
    <SiteShell nav="solid">
      <main>
        {" "}
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container">
            <div className="d-flex align-items-center gx-3">
              <a href="/" className="mx-3">الرئيسية</a>
              {" "}/{" "}
              <span className="mx-3 color_secondary">المنتجات</span>
            </div>
            {" "}
            <h2 className="fw-bold fsz-35 color_primary mb-0 mt-3">تسوق منتجاتنا</h2>
          </div>
        </section>
        {" "}
        {" "}
        <section className="products_pg productsCards_sec section bg_light">
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <div className="filter_box">
                  <form className="product_filter" id="productFilter" action="/products" method="get">
                    {hiddenParams(["main_category_ids", "sub_category_ids", "package_ids", "price_min", "price_max", "rating_min", "discounted", "page"])}
                    <input type="hidden" name="sort" value={sort}/>
                    {firstParam(params.q) && <input type="hidden" name="q" value={firstParam(params.q)}/>}
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title d-flex justify-content-between mb-0 w-100 fsz-18">
                          <span>التصنيفات</span>
                          {" "}
                          <i className="fa-light fa-grid-2"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        {categories === null ? <p className="fsz-14">التصنيفات غير متاحة الآن.</p> : categories.map((category) => (
                          <div className="filter_category" key={category.id}>
                            <div className="filter_option">
                              <input type="checkbox" id={`main-category-${category.id}`} name="main_category_ids" value={category.id} defaultChecked={selectedMainCategories.includes(String(category.id))} />
                              <label htmlFor={`main-category-${category.id}`}>{category.title}</label>
                              <span className="filter_count">{category.products_count ?? 0}</span>
                            </div>
                            {!!category.children?.length && (
                              <div className="filter_subcategories">
                                {category.children.map((child) => (
                                  <div className="filter_option" key={child.id}>
                                    <input type="checkbox" id={`sub-category-${child.id}`} name="sub_category_ids" value={child.id} defaultChecked={selectedSubCategories.includes(String(child.id))} />
                                    <label htmlFor={`sub-category-${child.id}`}>{child.title}</label>
                                    <span className="filter_count">{child.products_count ?? 0}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>العبوة</span>
                          {" "}
                          <i className="fa-light fa-box-open"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content mb-4">
                        <div className="package_options">
                          {!filters && <p className="fsz-14">خيارات العبوات غير متاحة الآن.</p>}
                          {packageOptions.map(([id, title]) => (
                            <label className="package_option" key={id}>
                              <input type="checkbox" name="package_ids" value={id} defaultChecked={selectedPackages.includes(String(id))} />
                              <span>{title}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>السعر (ر.س)</span>
                          {" "}
                          <i className="fa-light fa-coins"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        <div className="row g-2 price_inputs align-items-center">
                          <div className="col-5">
                            <input type="number" className="form-control" id="priceMin" name="price_min" placeholder="من" aria-label="أقل سعر" defaultValue={firstParam(params.price_min)} />
                          </div>
                          {" "}
                          <span className="col-lg-1 text-center fw-bold">-</span>
                          {" "}
                          <div className="col-5">
                            <input type="number" className="form-control" id="priceMax" name="price_max" placeholder="إلى" aria-label="أعلى سعر" defaultValue={firstParam(params.price_max)} />
                          </div>
                        </div>
                        {" "}
                        <p className="price_hint mb-0 fsz-12">{filters?.price ? `النطاق المتاح ${filters.price.min} – ${filters.price.max} ر.س` : "حدد السعر الأدنى والأعلى للمنتجات"}</p>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_group">
                      <div className="filter_head">
                        <h6 className="filter_title mb-0">
                          <span>التقييم</span>
                          {" "}
                          <i className="fa-light fa-users"></i>
                        </h6>
                      </div>
                      {" "}
                      <div className="filter_content">
                        <label className="rating_option" htmlFor="rating4">
                          <input type="radio" id="rating4" name="rating_min" value="4" defaultChecked={firstParam(params.rating_min) === "4"} />
                          {" "}
                          <span className="rating_text">4 فأكثر</span>
                          {" "}
                          <span className="rating_stars" aria-label="4 نجوم">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                          </span>
                        </label>
                        {" "}
                        <label className="rating_option" htmlFor="rating3">
                          <input type="radio" id="rating3" name="rating_min" value="3" defaultChecked={firstParam(params.rating_min) === "3"} />
                          {" "}
                          <span className="rating_text">3 فأكثر</span>
                          {" "}
                          <span className="rating_stars" aria-label="3 نجوم">
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                            {" "}
                            <i className="fa-solid fa-star"></i>
                          </span>
                        </label>
                      </div>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_discount pt-4 mt-0 border-top">
                      <input type="checkbox" id="discountOnly" name="discounted" value="1" defaultChecked={firstParam(params.discounted) === "1"} />
                      {" "}
                      <label htmlFor="discountOnly" className="fsz-15">عليه خصم</label>
                    </div>
                    {" "}
                    {" "}
                    <div className="filter_actions product_filter_actions mt-4">
                      <button type="submit" className="butn primary_butn">تطبيق الفلاتر</button>
                      <a href="/products" className="butn primary_border_butn">مسح الفلاتر</a>
                    </div>
                  </form>
                </div>
              </div>
              {" "}
              <div className="col-lg-9 ps-lg-5">
                {" "}
                <div className="filter_row mb-4">
                  <div className="row align-items-center justify-content-between">
                    <div className="col-lg-4">
                        <h6 className="mb-0">
                          عرض{" "}
                          <b>{productView?.pagination.total ?? "—"}</b>
                          {" "}منتج
                        </h6>
                    </div>
                    {" "}
                    <div className="col-lg-auto">
                      <form action="/products" method="get" className="product_sort_form">
                        {hiddenParams(["sort", "page"])}
                          <label className="visually-hidden" htmlFor="productSort">ترتيب المنتجات</label>
                          <select id="productSort" className="form-select" name="sort" defaultValue={sort}>
                            <option value="newest">الأحدث</option>
                            <option value="best_selling">الأكثر مبيعًا</option>
                            <option value="price_asc">السعر من الأقل للأعلى</option>
                            <option value="price_desc">السعر من الأعلى للأقل</option>
                            <option value="top_rated">الأعلى تقييمًا</option>
                          </select>
                          <button type="submit" className="butn primary_butn">تطبيق الترتيب</button>
                      </form>
                    </div>
                  </div>
                </div>
                {" "}
                {" "}
                <div className="selected_filters d-flex flex-wrap align-items-center gap-2 mt-3" id="selectedFilters" aria-label="الفلاتر المختارة" aria-live="polite"></div>
                {" "}
                {" "}
                {products === null ? (
                  <div className="row">
                    <div className="col-12 py-5 text-center">
                      <p role="status">تعذر تحميل المنتجات الآن. أعد المحاولة بعد قليل.</p>
                    </div>
                  </div>
                ) : <ApiProductGrid products={products} />}
                {productView && productView.pagination.last_page > 1 && <nav className="d-flex justify-content-center gap-3 mt-4" aria-label="صفحات المنتجات">
                  {page > 1 && <a href={queryFor({ page: String(page - 1) })}>السابق</a>}
                  <span>{page} / {productView.pagination.last_page}</span>
                  {productView.pagination.has_more_pages && <a href={queryFor({ page: String(page + 1) })}>التالي</a>}
                </nav>}

              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
