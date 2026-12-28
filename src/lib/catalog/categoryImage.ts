import { productImageUrl } from "@/lib/api/server";
import type { ApiCategory } from "@/lib/api/types";

/** Prefer CMS artwork, with the approved category artwork as a fallback. */
export const categoryImage = (category: ApiCategory, index: number) =>
  productImageUrl(category.image) || `/images/categ-${(index % 4) + 1}.png`;
