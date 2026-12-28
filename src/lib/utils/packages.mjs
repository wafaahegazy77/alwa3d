/**
 * The package to start with: the API's default, or the first one.
 * @template {{ package_id: number }} T
 * @param {T[] | null | undefined} packages
 * @param {number | null | undefined} defaultId
 * @returns {T | null}
 */
export const initialPackage = (packages, defaultId) =>
  packages?.find((item) => item.package_id === defaultId) ?? packages?.[0] ?? null;

/**
 * Old price and discount to show for a package. A discount is shown only when the API sends one.
 * @param {{ price: number, price_before_discount?: number | null, discount_percent?: number | null }} item
 */
export const packageOffer = (item) => ({
  oldPrice: item.price_before_discount != null && item.price_before_discount > item.price ? item.price_before_discount : null,
  discount: item.discount_percent && item.discount_percent > 0 ? item.discount_percent : null,
});
