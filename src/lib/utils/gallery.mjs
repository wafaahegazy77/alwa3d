/**
 * Build the product gallery: the main image first, then the CMS gallery in its
 * own order. Entries without a usable source and repeated images are dropped.
 * @template T
 * @param {string | null} main
 * @param {Array<{ sort?: number | null, image?: T | null }> | null | undefined} items
 * @param {(image: T | null | undefined) => string | null} resolve
 * @returns {string[]}
 */
export function collectGallery(main, items, resolve) {
  const ordered = [...(items ?? [])].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
  const urls = [main, ...ordered.map((item) => resolve(item.image))];
  return [...new Set(urls.filter((url) => typeof url === "string" && url !== ""))];
}
