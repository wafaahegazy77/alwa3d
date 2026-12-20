import "server-only";

export type ApiImage = {
  original?: string | null;
  thumb?: { webp?: string | null; src?: string | null } | null;
  card?: { webp?: string | null; src?: string | null } | null;
  detail?: { webp?: string | null; src?: string | null } | null;
};

export type ApiPackage = {
  package_id: number;
  title: string;
  price: number;
  price_before_discount?: number | null;
  discount_percent?: number | null;
};

export type ApiProduct = {
  id: number;
  sku?: string | null;
  title: string;
  origin?: string | null;
  image?: ApiImage | null;
  is_featured?: boolean;
  main_category?: { id: number; title: string } | null;
  sub_category?: { id: number; title: string } | null;
  packages?: ApiPackage[];
  default_package_id?: number | null;
  starting_price?: number | null;
  starting_old_price?: number | null;
  discount_percent?: number | null;
  rating_avg?: number | null;
  reviews_count?: number | null;
  sold_qty?: number | null;
  description?: string | null;
  content?: string | null;
  gallery?: ApiImage[];
};

export type ApiCategory = {
  id: number;
  parent_id: number | null;
  title: string;
  image?: ApiImage | null;
  show_on_home?: boolean;
  products_count?: number;
  children?: ApiCategory[];
};

type ApiEnvelope<T> = {
  success: boolean;
  message?: string | null;
  data: T;
  meta?: unknown;
};

export type ProductQuery = Partial<{
  main_category_id: string | number;
  sub_category_id: string | number;
  main_category_ids: string;
  sub_category_ids: string;
  package_ids: string;
  price_min: string | number;
  price_max: string | number;
  rating_min: string | number;
  discounted: string | number;
  featured: string | number;
  q: string;
  sort: "best_selling" | "newest" | "price_asc" | "price_desc" | "top_rated";
  page: string | number;
  per_page: string | number;
}>;

function apiBaseUrl(): string {
  return (process.env.ALWAAD_API_BASE_URL || "https://alwaad.gamal.inspire-sa.com").replace(/\/+$/, "");
}

async function getApiData<T>(path: string, query?: ProductQuery): Promise<T | null> {
  const secret = process.env.ALWAAD_API_SECRET;
  if (!secret) return null;

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }

  const queryString = search.toString();
  const url = `${apiBaseUrl()}/api/v1/${path}${queryString ? `?${queryString}` : ""}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        lang: process.env.ALWAAD_API_LANG || "ar",
        secret,
      },
      cache: "no-store",
    });
    if (!response.ok) return null;

    const result = (await response.json()) as ApiEnvelope<T>;
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export async function getProducts(query?: ProductQuery): Promise<ApiProduct[] | null> {
  return getApiData<ApiProduct[]>("products", query);
}

export async function getProduct(id: string | number): Promise<ApiProduct | null> {
  return getApiData<ApiProduct>(`products/${encodeURIComponent(String(id))}`);
}

export async function getCategories(): Promise<ApiCategory[] | null> {
  return getApiData<ApiCategory[]>("categories");
}

export function productImageUrl(image?: ApiImage | null): string | null {
  const candidate = image?.card?.webp || image?.card?.src || image?.thumb?.webp || image?.thumb?.src || image?.original;
  if (!candidate) return null;

  try {
    const url = new URL(candidate, apiBaseUrl());
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
      return `${new URL(apiBaseUrl()).origin}${url.pathname}${url.search}${url.hash}`;
    }
    return url.toString();
  } catch {
    return candidate;
  }
}
