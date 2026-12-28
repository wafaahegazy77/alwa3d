export const MAX_QTY = 99;

/** @param {unknown} value */
export function clampQty(value) {
  const qty = Math.trunc(Number(value));
  return Number.isFinite(qty) ? Math.min(MAX_QTY, Math.max(1, qty)) : 1;
}

/**
 * Whether the cart can go to checkout. Every rule comes from the API's reply.
 * @param {{ items: Array<{ is_available?: boolean }>, min_order?: { is_met: boolean } | null }} cart
 */
export const canCheckout = (cart) =>
  cart.items.length > 0 && (cart.min_order?.is_met ?? true) && cart.items.every((item) => item.is_available !== false);

/**
 * Progress toward free delivery as a percentage, or null when it is not offered.
 * @param {{ enabled: boolean, threshold: number, remaining: number } | null | undefined} delivery
 */
export function shippingProgress(delivery) {
  if (!delivery?.enabled) return null;
  const { threshold, remaining } = delivery;
  return threshold > 0 ? Math.min(100, Math.max(0, ((threshold - remaining) / threshold) * 100)) : 100;
}

/**
 * Stored guest items that are still well formed.
 * @param {unknown} items
 * @returns {Array<{ product_id: number, package_id: number, qty: number }>}
 */
export function validCartItems(items) {
  const isId = (/** @type {unknown} */ value) => Number.isSafeInteger(value) && Number(value) > 0;
  return Array.isArray(items)
    ? items.filter((item) => item && isId(item.product_id) && isId(item.package_id) && isId(item.qty) && item.qty <= MAX_QTY)
    : [];
}

/**
 * Add one package to a guest cart, joining an existing line for the same package.
 * @param {Array<{ product_id: number, package_id: number, qty: number }>} items
 * @param {number} productId
 * @param {number} packageId
 */
export function addToItems(items, productId, packageId) {
  const same = (/** @type {{ product_id: number, package_id: number }} */ item) => item.product_id === productId && item.package_id === packageId;
  const existing = items.find(same);
  if (existing && existing.qty >= MAX_QTY) throw new Error("وصلت للحد الأقصى للكمية.");
  return existing ? items.map((item) => same(item) ? { ...item, qty: item.qty + 1 } : item)
    : [...items, { product_id: productId, package_id: packageId, qty: 1 }];
}
