/**
 * Products for the hero: featured ones, then best sellers, then the newest. A null
 * list means its request failed, and an empty result shows the approved jars instead.
 * @template T
 * @param {...(T[] | null | undefined)} lists
 * @returns {T[]}
 */
export const heroProducts = (...lists) => (lists.find((list) => list?.length) ?? []).slice(0, 3);
