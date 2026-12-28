import { scoped } from "@/lib/utils/cx";
import { sortOptions, toApiQuery, type ProductFilterState } from "@/lib/utils/product-query.mjs";
import ListingForm from "@/components/products/listing/ListingForm/ListingForm";
import styles from "../styles/ProductListing.module.scss";

const cx = scoped(styles);

/** The other active filters, so each small form keeps them. */
function Carry({ state, except }: { state: ProductFilterState; except: string }) {
  return Object.entries(toApiQuery(state)).filter(([key]) => ![except, "page", "per_page"].includes(key))
    .map(([key, value]) => <input key={key} type="hidden" name={key} value={value} />);
}

export default function ListingToolbar({ state, total }: { state: ProductFilterState; total: number | null }) {
  return (
    <div data-motion="panel" className={cx("toolbar mb-4")}>
      <p className={cx("toolbar_count")} role="status">عرض <b>{total ?? "—"}</b> منتج</p>
      <ListingForm className={cx("search_form")} label="البحث في المنتجات">
        <Carry state={state} except="q" />
        <input type="search" name="q" className="form-control" placeholder="ابحث عن منتج" aria-label="ابحث عن منتج" defaultValue={state.q} />
        <button type="submit" aria-label="بحث"><i className="fa-light fa-magnifying-glass" aria-hidden="true" /></button>
      </ListingForm>
      <ListingForm className={cx("product_sort_form")} label="ترتيب المنتجات" autoSubmit>
        <Carry state={state} except="sort" />
        <label className="visually-hidden" htmlFor="productSort">ترتيب المنتجات</label>
        <select id="productSort" className="form-select" name="sort" defaultValue={state.sort}>
          {sortOptions.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
        </select>
        <noscript><button type="submit" className="butn primary_butn">ترتيب</button></noscript>
      </ListingForm>
    </div>
  );
}
