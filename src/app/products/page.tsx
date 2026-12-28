import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import ListingNavigation from "@/components/products/listing/ListingNavigation/ListingNavigation";
import ListingLinks from "@/components/products/listing/ListingLinks/ListingLinks";
import ListingResults from "@/components/products/listing/ListingResults/ListingResults";
import ListingToolbar from "@/components/products/listing/ListingToolbar/ListingToolbar";
import ProductFilters from "@/components/products/listing/ProductFilters/ProductFilters";
import styles from "@/components/products/listing/styles/ProductListing.module.scss";
import ProductGrid from "@/components/products/ProductGrid/ProductGrid";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import Pagination from "@/components/shared/ui/Pagination/Pagination";
import { getCategories, getProductFilters, getProductsView } from "@/lib/api/server";
import { scoped } from "@/lib/utils/cx";
import { activeFilters, parseFilters, productsHref, toApiQuery } from "@/lib/utils/product-query.mjs";

export const metadata: Metadata = { title: "المنتجات | الوعد" };

const cx = scoped(styles);

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const state = parseFilters(await searchParams);
  const [view, filters] = await Promise.all([getProductsView(toApiQuery(state)), getProductFilters()]);
  const categories = filters?.categories ?? await getCategories();
  const chips = activeFilters(state, { categories: categories ?? [], packages: filters?.packages ?? [] });
  const version = productsHref(state, { page: state.page });

  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: "المنتجات" }]} />
        <section className={cx("products_pg section bg_light pt-4")}>
          <div className="container">
            <h1 className="fw-bold fsz-35 color_primary mb-4">تسوق منتجاتنا</h1>
            <ListingNavigation>
              <div className="row">
                {/* A new key resets the fields to match the address after chips, clear or back. */}
                <div className="col-lg-3"><ProductFilters key={version} state={state} filters={filters} categories={categories} /></div>
                <div className="col-lg-9 ps-lg-5">
                  <ListingToolbar key={version} state={state} total={view?.pagination.total ?? null} />
                  {chips.length > 0 && (
                    <ListingLinks className={cx("selected_filters d-flex flex-wrap align-items-center gap-2 mb-4")}>
                      {chips.map(({ label, href }) => (
                        <a className={cx("selected_filter_chip")} href={href} key={href} aria-label={`إزالة فلتر ${label}`}><span>{label}</span> <i className="fa-solid fa-xmark" aria-hidden="true" /></a>
                      ))}
                    </ListingLinks>
                  )}
                  <ListingResults version={version}>
                    {!view ? <LoadError title="تعذر تحميل المنتجات" retryHref={version} />
                      : view.products.length ? <ProductGrid products={view.products} />
                      : (
                        <ListingLinks className="text-center py-5">
                          <p className="mb-3">{chips.length ? "لا توجد منتجات مطابقة لاختياراتك." : "لا توجد منتجات في المتجر حاليًا."}</p>
                          {chips.length > 0 && <a href="/products" className="butn primary_border_butn mx-auto">مسح الفلاتر</a>}
                        </ListingLinks>
                      )}
                    {view && <ListingLinks><Pagination page={state.page} last={view.pagination.last_page} label="صفحات المنتجات" href={(page) => productsHref(state, { page })} /></ListingLinks>}
                  </ListingResults>
                </div>
              </div>
            </ListingNavigation>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
