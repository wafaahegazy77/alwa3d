/**
 * Page numbers to offer: the first, the last and those around the current one.
 * A gap is marked with null.
 * @param {number} page
 * @param {number} last
 * @returns {Array<number | null>}
 */
export function pageList(page, last) {
  const wanted = [...new Set([1, page - 1, page, page + 1, last])].filter((item) => item >= 1 && item <= last).sort((a, b) => a - b);
  return wanted.flatMap((item, index) => {
    const gap = index ? item - wanted[index - 1] : 1;
    return gap === 1 ? [item] : gap === 2 ? [item - 1, item] : [null, item];
  });
}
