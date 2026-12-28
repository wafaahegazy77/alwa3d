/**
 * The products page keeps every filter in the address, so results can be shared and
 * work without JavaScript. This module is the only place that reads and writes it.
 *
 * @typedef {"best_selling" | "newest" | "price_asc" | "price_desc" | "top_rated"} ProductSort
 * @typedef {{
 *   q: string, main: string[], sub: string[], packages: string[],
 *   priceMin: string, priceMax: string, rating: string, discounted: boolean,
 *   sort: ProductSort, page: number,
 * }} ProductFilterState
 */

/** @type {Array<{ value: ProductSort, label: string }>} */
export const sortOptions = [
  { value: "newest", label: "الأحدث" },
  { value: "best_selling", label: "الأكثر مبيعًا" },
  { value: "price_asc", label: "السعر من الأقل للأعلى" },
  { value: "price_desc", label: "السعر من الأعلى للأقل" },
  { value: "top_rated", label: "الأعلى تقييمًا" },
];

const PER_PAGE = 30;

/**
 * @param {Record<string, string | string[] | undefined>} params
 * @returns {ProductFilterState}
 */
export function parseFilters(params) {
  const first = (/** @type {string} */ key) => { const value = params[key]; return ((Array.isArray(value) ? value[0] : value) ?? "").trim(); };
  const ids = (/** @type {string} */ key) => [...new Set([params[key] ?? []].flat().flatMap((part) => part.split(",")).map((id) => id.trim()).filter((id) => /^[1-9]\d*$/.test(id)))];
  const amount = (/** @type {string} */ key) => { const value = first(key); return value !== "" && Number(value) >= 0 ? String(Number(value)) : ""; };
  let priceMin = amount("price_min");
  let priceMax = amount("price_max");
  if (priceMin && priceMax && Number(priceMin) > Number(priceMax)) [priceMin, priceMax] = [priceMax, priceMin];
  const page = Number(first("page"));
  const sort = first("sort");
  return {
    q: first("q").slice(0, 100),
    main: ids("main_category_ids"), sub: ids("sub_category_ids"), packages: ids("package_ids"),
    priceMin, priceMax,
    rating: /^[1-5]$/.test(first("rating_min")) ? first("rating_min") : "",
    discounted: first("discounted") === "1",
    sort: /** @type {ProductSort} */ (sortOptions.some((option) => option.value === sort) ? sort : "newest"),
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

/** Parameters of GET products. Empty filters are left out. @param {ProductFilterState} state */
export function toApiQuery(state) {
  return Object.fromEntries(Object.entries({
    q: state.q,
    main_category_ids: state.main.join(","), sub_category_ids: state.sub.join(","), package_ids: state.packages.join(","),
    price_min: state.priceMin, price_max: state.priceMax, rating_min: state.rating,
    discounted: state.discounted ? "1" : "",
    sort: state.sort, page: String(state.page), per_page: String(PER_PAGE),
  }).filter(([, value]) => value !== ""));
}

/**
 * Address of the products page for these filters. Any change other than the page goes back to page one.
 * @param {ProductFilterState} state
 * @param {Partial<ProductFilterState>} [changes]
 */
export function productsHref(state, changes = {}) {
  const query = toApiQuery({ ...state, page: 1, ...changes });
  delete query.per_page;
  if (query.page === "1") delete query.page;
  if (query.sort === "newest") delete query.sort;
  const text = new URLSearchParams(query).toString();
  return text ? `/products?${text}` : "/products";
}

/**
 * Active filters with the address that removes each one.
 * @param {ProductFilterState} state
 * @param {{ categories: Array<{ id: number, title: string, children?: Array<{ id: number, title: string }> }>, packages: Array<{ id: number, title: string }> }} options
 */
export function activeFilters(state, { categories, packages }) {
  const title = (/** @type {Array<{ id: number, title: string }>} */ list, /** @type {string} */ id) => list.find((item) => String(item.id) === id)?.title;
  const children = categories.flatMap((category) => category.children ?? []);
  const without = (/** @type {string[]} */ list, /** @type {string} */ id) => list.filter((item) => item !== id);
  const { priceMin: min, priceMax: max } = state;
  return [
    ...(state.q ? [{ label: `بحث: ${state.q}`, href: productsHref(state, { q: "" }) }] : []),
    ...state.main.map((id) => ({ label: title(categories, id) ?? `تصنيف ${id}`, href: productsHref(state, { main: without(state.main, id) }) })),
    ...state.sub.map((id) => ({ label: title(children, id) ?? `تصنيف ${id}`, href: productsHref(state, { sub: without(state.sub, id) }) })),
    ...state.packages.map((id) => ({ label: title(packages, id) ?? `عبوة ${id}`, href: productsHref(state, { packages: without(state.packages, id) }) })),
    ...(min || max ? [{ label: `السعر: ${min && max ? `${min} - ${max}` : min ? `من ${min}` : `حتى ${max}`} ر.س`, href: productsHref(state, { priceMin: "", priceMax: "" }) }] : []),
    ...(state.rating ? [{ label: `التقييم ${state.rating} فأكثر`, href: productsHref(state, { rating: "" }) }] : []),
    ...(state.discounted ? [{ label: "عليه خصم", href: productsHref(state, { discounted: false }) }] : []),
  ];
}
