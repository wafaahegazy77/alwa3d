import type { ApiCategory, ProductFilters as Filters } from "@/lib/api/server";
import { scoped } from "@/lib/utils/cx";
import type { ProductFilterState } from "@/lib/utils/product-query.mjs";
import ListingForm from "@/components/products/listing/ListingForm/ListingForm";
import ListingLinks from "@/components/products/listing/ListingLinks/ListingLinks";
import FilterPanel from "../FilterPanel/FilterPanel";
import styles from "../styles/ProductListing.module.scss";

const cx = scoped(styles);

function Group({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <fieldset className={cx("filter_group")}>
      <legend className={cx("filter_head")}><span className={cx("filter_title d-flex justify-content-between align-items-center w-100 fsz-18")}><span>{title}</span><i className={`fa-light ${icon}`} aria-hidden="true" /></span></legend>
      <div className={cx("filter_content")}>{children}</div>
    </fieldset>
  );
}

export default function ProductFilters({ state, filters, categories }: { state: ProductFilterState; filters: Filters | null; categories: ApiCategory[] | null }) {
  const activeCount = state.main.length + state.sub.length + state.packages.length
    + Number(!!(state.priceMin || state.priceMax)) + Number(!!state.rating) + Number(state.discounted);
  return (
    <FilterPanel active={activeCount}>
      <div className={cx("filter_box")}>
        <ListingForm className={cx("product_filter")} label="تصفية المنتجات">
          <input type="hidden" name="sort" value={state.sort} />
          {state.q && <input type="hidden" name="q" value={state.q} />}
          <Group title="التصنيفات" icon="fa-grid-2">
            {categories === null ? <p className="fsz-14">التصنيفات غير متاحة الآن.</p> : categories.map((category) => (
              <div className={cx("filter_category")} key={category.id}>
                <Check id={`main-${category.id}`} name="main_category_ids" value={category.id} label={category.title} count={category.products_count} checked={state.main.includes(String(category.id))} />
                {!!category.children?.length && <div className={cx("filter_subcategories")}>{category.children.map((child) => (
                  <Check key={child.id} id={`sub-${child.id}`} name="sub_category_ids" value={child.id} label={child.title} count={child.products_count} checked={state.sub.includes(String(child.id))} />
                ))}</div>}
              </div>
            ))}
          </Group>
          <Group title="العبوة" icon="fa-box-open">
            <div className={cx("package_options mb-4")}>
              {!filters && <p className="fsz-14">خيارات العبوات غير متاحة الآن.</p>}
              {filters?.packages.map((item) => (
                <label className={cx("package_option")} key={item.id}>
                  <input type="checkbox" name="package_ids" value={item.id} defaultChecked={state.packages.includes(String(item.id))} /><span>{item.title}</span>
                </label>
              ))}
            </div>
          </Group>
          <Group title="السعر (ر.س)" icon="fa-coins">
            <div className={cx("price_inputs d-flex gap-2 align-items-center")}>
              <input type="number" min="0" step="any" inputMode="decimal" className="form-control" name="price_min" placeholder="من" aria-label="أقل سعر" defaultValue={state.priceMin} />
              <span className="fw-bold" aria-hidden="true">-</span>
              <input type="number" min="0" step="any" inputMode="decimal" className="form-control" name="price_max" placeholder="إلى" aria-label="أعلى سعر" defaultValue={state.priceMax} />
            </div>
            <p className={cx("price_hint mb-0 fsz-12")}>{filters?.price ? `النطاق المتاح ${filters.price.min} – ${filters.price.max} ر.س` : "حدد السعر الأدنى والأعلى للمنتجات"}</p>
          </Group>
          <Group title="التقييم" icon="fa-star">
            {[4, 3].map((stars) => (
              <label className={cx("rating_option")} key={stars}>
                <input type="radio" name="rating_min" value={stars} defaultChecked={state.rating === String(stars)} />
                <span className={cx("rating_text")}>{stars} فأكثر</span>
                <span className={cx("rating_stars")} aria-hidden="true">{Array.from({ length: stars }, (_, index) => <i className="fa-solid fa-star" key={index} />)}</span>
              </label>
            ))}
          </Group>
          <div className={cx("filter_discount pt-4 mt-0 border-top")}>
            <input type="checkbox" id="discountOnly" name="discounted" value="1" defaultChecked={state.discounted} />
            <label htmlFor="discountOnly" className="fsz-15">عليه خصم</label>
          </div>
          <ListingLinks className={cx("filter_actions product_filter_actions mt-4")}>
            <button type="submit" className="butn primary_butn">تطبيق الفلاتر</button>
            <a href="/products" className="butn primary_border_butn">مسح الفلاتر</a>
          </ListingLinks>
        </ListingForm>
      </div>
    </FilterPanel>
  );
}

function Check({ id, name, value, label, count, checked }: { id: string; name: string; value: number; label: string; count?: number; checked: boolean }) {
  return (
    <div className={cx("filter_option")}>
      <input type="checkbox" id={id} name={name} value={value} defaultChecked={checked} />
      <label htmlFor={id}>{label}</label>
      <span className={cx("filter_count")}>{count ?? 0}</span>
    </div>
  );
}
