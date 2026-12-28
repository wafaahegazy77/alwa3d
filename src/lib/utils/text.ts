import type { ApiContentPage, ApiPageItem } from "@/lib/api/types";

/** Strip CMS markup for places that render plain text. */
export function plainText(value?: string | null): string {
  return (value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export const pageTitle = (page: ApiContentPage | null) => plainText(page?.title || page?.name);
export const pageDescription = (page: ApiContentPage | null) => plainText(page?.description || page?.content);
export const itemTitle = (item: ApiPageItem) => plainText(item.title || item.name || item.label);
export const itemDescription = (item: ApiPageItem) => plainText(item.description || item.body || item.text || item.content);
