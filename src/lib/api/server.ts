import "server-only";
import { randomUUID } from "node:crypto";
import { cache } from "react";
import { apiBaseUrl, apiLang, apiSecret, reportApiConfig, reportApiFailure } from "./config";
import { collectGallery } from "@/lib/utils/gallery.mjs";
import type {
  ApiImage,
  ApiProduct,
  ApiCategory,
  ApiContentPage,
  ApiPageSummary,
  ApiSettings,
  ApiCustomerReview,
  ApiCart,
  ApiUserProfile,
  ApiAddress,
  ApiAddressOption,
  ApiPaymentMethod,
  ApiCheckoutSummary,
  ApiCheckoutOrder,
  ApiOrderSummary,
  OrderTab,
  ApiOrdersPage,
  ApiCheckoutStatus,
} from "./types";

export const DEFAULT_PRODUCT_IMAGE_URL = "/images/prod-default.png";
export const DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL = "/images/jar-default.png";

export * from "./types";

type ApiEnvelope<T> = {
  success: boolean;
  message?: string | null;
  data: T;
  meta?: unknown;
};

export type ApiMutationResult<T> = {
  success: boolean;
  status: number;
  message?: string | null;
  data?: T;
  errors?: unknown;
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

const READ_TIMEOUT_MS = 15_000;

type ApiQuery = Record<string, string | number | boolean | undefined>;

async function getApiData<T>(path: string, query?: ApiQuery, accessToken?: string): Promise<T | null> {
  if (!reportApiConfig()) return null;
  const secret = apiSecret();

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }

  const queryString = search.toString();
  const url = `${apiBaseUrl()}/api/v1/${path}${queryString ? `?${queryString}` : ""}`;

  try {
    const headers: Record<string, string> = {
      Accept: "application/json",
      lang: apiLang(),
      secret,
    };
    if (path === "settings" || path === "pages" || path.startsWith("pages/")) {
      headers["Idempotency-Key"] = randomUUID();
    }
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

    const response = await fetch(url, {
      method: "GET",
      headers,
      cache: "no-store",
      // A stalled backend should fall back to the page's error state, not hang it.
      signal: AbortSignal.timeout(READ_TIMEOUT_MS),
    });
    if (!response.ok) {
      reportApiFailure("GET", path, response.status);
      return null;
    }
    const result = (await response.json()) as ApiEnvelope<T>;
    if (!result.success) reportApiFailure("GET", path, "success=false");
    return result.success ? result.data : null;
  } catch (error) {
    reportApiFailure("GET", path, error instanceof Error ? error.name : "unknown error");
    return null;
  }
}

async function mutateApiData<T>(method: "GET" | "POST" | "PATCH" | "DELETE", path: string, body: unknown, accessToken?: string, idempotencyKey?: string): Promise<ApiMutationResult<T>> {
  const secret = apiSecret();
  if (!reportApiConfig()) {
    return { success: false, status: 500, message: "إعدادات الاتصال بالخادم غير مكتملة." };
  }

  try {
    const headers: Record<string, string> = {
        Accept: "application/json",
        "Content-Type": "application/json",
        lang: apiLang(),
        secret,
    };
    if (method !== "GET") headers["Idempotency-Key"] = idempotencyKey || randomUUID();
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

    const response = await fetch(`${apiBaseUrl()}/api/v1/${path}`, {
      method,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      cache: "no-store",
    });
    if (response.status >= 500) reportApiFailure(method, path, response.status);
    const result = await response.json().catch(() => null) as (Partial<ApiEnvelope<T>> & { errors?: unknown }) | null;

    return {
      success: response.ok && result?.success === true,
      status: response.status,
      message: result?.message || null,
      data: result?.data,
      errors: result?.errors,
      meta: result?.meta,
    };
  } catch (error) {
    reportApiFailure(method, path, error instanceof Error ? error.name : "unknown error");
    return { success: false, status: 502, message: "تعذر الاتصال بالخادم. حاول مرة أخرى." };
  }
}

export async function postApiData<T>(path: string, body: unknown, accessToken?: string, idempotencyKey?: string): Promise<ApiMutationResult<T>> {
  return mutateApiData<T>("POST", path, body, accessToken, idempotencyKey);
}

export async function getApiResult<T>(path: string, accessToken?: string): Promise<ApiMutationResult<T>> {
  return mutateApiData<T>("GET", path, undefined, accessToken);
}

export type ApiProductReview = { id: number; customer_name: string; customer_initial?: string | null; rating: number; comment?: string | null; created_at?: string | null };
export type ReviewSummary = { average: number; count: number; distribution: Record<string, number> };
export type ReviewPagination = { current_page: number; per_page: number; total: number; last_page: number; has_more_pages: boolean };

export async function getProductReviews(id: number, page = 1) {
  const result = await getApiResult<ApiProductReview[]>(`products/${id}/reviews?page=${page}&per_page=10`);
  const meta = result.meta as { summary?: ReviewSummary; pagination?: ReviewPagination } | undefined;
  if (!result.success || !Array.isArray(result.data)) return null;
  return {
    reviews: result.data,
    summary: meta?.summary ?? null,
    pagination: meta?.pagination ?? { current_page: page, per_page: 10, total: result.data.length, last_page: page, has_more_pages: false },
  };
}

export type ApiNotification = {
  id: number;
  title: string;
  body?: string | null;
  created_at?: string | null;
  created_at_label?: string | null;
  is_read: boolean;
  type: string;
  link_type?: string | null;
  link_id?: number | null;
};

export type NotificationFilter = "all" | "unread";
export type NotificationPagination = { current_page: number; per_page: number; total: number; last_page: number; has_more_pages: boolean };

export async function getNotificationsView(token: string, page = 1, filter: NotificationFilter = "all") {
  const [list, count] = await Promise.all([
    getApiResult<ApiNotification[]>(`notifications?page=${page}&per_page=10&filter=${filter}`, token),
    getApiResult<{ count: number }>("notifications/unread-count", token),
  ]);
  if (!list.success || !Array.isArray(list.data) || !count.success || typeof count.data?.count !== "number") {
    const failure = !list.success ? list : count;
    return { success: false as const, status: failure.status >= 400 ? failure.status : 502, message: failure.message || "تعذر تحميل الإشعارات." };
  }
  const pagination = (list.meta as { pagination?: NotificationPagination } | undefined)?.pagination;
  return { success: true as const, status: 200, data: list.data, unreadCount: count.data.count, pagination: pagination ?? { current_page: page, per_page: 10, total: list.data.length, last_page: page, has_more_pages: false } };
}

export async function patchApiData<T>(path: string, body: unknown, accessToken: string): Promise<ApiMutationResult<T>> {
  return mutateApiData<T>("PATCH", path, body, accessToken);
}

export async function deleteApiData<T>(path: string, accessToken: string): Promise<ApiMutationResult<T>> {
  return mutateApiData<T>("DELETE", path, undefined, accessToken);
}

export async function getProducts(query?: ProductQuery): Promise<ApiProduct[] | null> {
  return getApiData<ApiProduct[]>("products", query);
}

export type ProductPagination = { current_page: number; per_page: number; total: number; last_page: number; has_more_pages: boolean };
export type ProductFilters = { categories: ApiCategory[]; packages: Array<{ id: number; title: string; products_count?: number }>; price: { min: number; max: number } };
export async function getProductsView(query: ProductQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value !== undefined && value !== "") params.set(key, String(value));
  const result = await getApiResult<ApiProduct[]>(`products?${params}`);
  if (!result.success || !Array.isArray(result.data)) return null;
  const pagination = (result.meta as { pagination?: ProductPagination } | undefined)?.pagination;
  return { products: result.data, pagination: pagination ?? { current_page: Number(query.page || 1), per_page: Number(query.per_page || 30), total: result.data.length, last_page: Number(query.page || 1), has_more_pages: false } };
}
export async function getProductFilters(): Promise<ProductFilters | null> { return getApiData<ProductFilters>("products/filters"); }
export async function getSimilarProducts(id: number): Promise<ApiProduct[] | null> { return getApiData<ApiProduct[]>(`products/${id}/similar`); }
type ApiOffer = ApiProduct & { price: number; price_before_discount?: number | null; package_id: number; package_title: string };
export async function getOffers(): Promise<ApiProduct[] | null> {
  const offers = await getApiData<ApiOffer[]>("products/offers");
  return offers?.map(offer => ({ ...offer, starting_price: offer.price, starting_old_price: offer.price_before_discount, packages: [{ package_id: offer.package_id, title: offer.package_title, price: offer.price, price_before_discount: offer.price_before_discount, discount_percent: offer.discount_percent }] })) ?? null;
}
export async function getPaymentMethods(): Promise<ApiPaymentMethod[] | null> { return getApiData<ApiPaymentMethod[]>("payment-methods"); }
export async function getFaqs(): Promise<Array<{ id: number; question: string; answer: string }> | null> {
  type Faq = { id: number; question: string; answer: string };
  const items = new Map<number, Faq>();
  for (let page = 1; page <= 1000; page++) {
    const result = await getApiResult<Faq[]>(`faqs?page=${page}&per_page=100`);
    if (!result.success || !Array.isArray(result.data)) return null;
    const size = items.size;
    result.data.forEach(item => items.set(item.id, item));
    const pagination = (result.meta as { pagination?: ProductPagination } | undefined)?.pagination;
    if (!pagination?.has_more_pages || items.size === size) return [...items.values()];
  }
  return null;
}

export async function getProduct(id: string | number, accessToken?: string): Promise<ApiProduct | null> {
  return getApiData<ApiProduct>(`products/${encodeURIComponent(String(id))}`, undefined, accessToken);
}

// These are read by the layout, the page and its metadata. cache() shares one
// request per server render without keeping content between visitors.
export const getCategories = cache(async (): Promise<ApiCategory[] | null> => getApiData<ApiCategory[]>("categories"));

export const getPage = cache(async (key: string): Promise<ApiContentPage | null> => getApiData<ApiContentPage>(`pages/${encodeURIComponent(key)}`));

export const getPages = cache(async (): Promise<ApiPageSummary[] | null> => getApiData<ApiPageSummary[]>("pages"));

export const getSettings = cache(async (): Promise<ApiSettings | null> => getApiData<ApiSettings>("settings"));

export async function getCustomerReviews(): Promise<ApiCustomerReview[] | null> {
  return getApiData<ApiCustomerReview[]>("reviews");
}

/** Resolve image addresses on the server, since the browser does not know the API's base URL. */
export function withCartImages(cart: ApiCart): ApiCart {
  return { ...cart, items: (cart.items ?? []).map((item) => ({ ...item, image: { original: productImageUrl(item.image) } })) };
}

export async function getCart(accessToken: string, couponCode?: string): Promise<ApiCart | null> {
  const cart = await getApiData<ApiCart>("cart", { coupon_code: couponCode }, accessToken);
  return cart && withCartImages(cart);
}

export async function getCheckoutSummary(accessToken: string, addressId?: number, couponCode?: string): Promise<ApiCheckoutSummary | null> {
  const summary = await getApiData<ApiCheckoutSummary>("checkout/summary", { address_id: addressId, coupon_code: couponCode }, accessToken);
  return summary?.cart ? { ...summary, cart: withCartImages(summary.cart) } : summary;
}

export async function getCheckoutStatus(accessToken: string, token: string): Promise<ApiCheckoutStatus | null> {
  return getApiData<ApiCheckoutStatus>(`checkout/${encodeURIComponent(token)}/status`, undefined, accessToken);
}

export async function getOrder(accessToken: string, id: number): Promise<ApiCheckoutOrder | null> {
  return getApiData<ApiCheckoutOrder>(`orders/${id}`, undefined, accessToken);
}

export async function getOrders(accessToken: string, tab: OrderTab, page: number): Promise<ApiOrdersPage | null> {
  const query = new URLSearchParams({ tab, page: String(page), per_page: "10" });
  const result = await getApiResult<ApiOrderSummary[]>(`orders?${query}`, accessToken);
  if (!result.success || !Array.isArray(result.data)) return null;
  const meta = result.meta as { pagination?: ApiOrdersPage["pagination"]; counts?: ApiOrdersPage["counts"] } | undefined;
  return {
    orders: result.data,
    pagination: meta?.pagination ?? { current_page: page, per_page: 10, total: result.data.length, last_page: page, has_more_pages: false },
    counts: meta?.counts ?? { all: 0, current: 0, completed: 0, cancelled: 0 },
  };
}

export function checkoutPaymentUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const apiOrigin = new URL(apiBaseUrl()).origin;
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
      if (!url.pathname.startsWith("/api/v1/payments/")) return null;
      return `${apiOrigin}${url.pathname}${url.search}`;
    }
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function quoteCart(items: Array<{ product_id: number; package_id: number; qty: number }>, couponCode?: string | null): Promise<ApiCart | null> {
  const result = await postApiData<ApiCart>("cart/quote", {
    items,
    coupon_code: couponCode?.trim() || null,
  });
  return result.success ? result.data ?? null : null;
}

export const getMyProfile = cache(async (accessToken: string): Promise<ApiUserProfile | null> =>
  getApiData<ApiUserProfile>("users/me", undefined, accessToken));

export type ApiWishlistToggle = { product_id: number; is_in_wishlist: boolean; wishlist_count: number };

export async function getWishlistResult(accessToken: string): Promise<ApiMutationResult<ApiProduct[]>> {
  const products = new Map<number, ApiProduct>();
  const perPage = 10;
  for (let page = 1; page <= 1000; page++) {
    const result = await mutateApiData<ApiProduct[]>("GET", `wishlist?page=${page}&per_page=${perPage}`, undefined, accessToken);
    if (!result.success) return { success: false, status: result.status, message: result.message };
    const items = result.data;
    if (!Array.isArray(items)) return { success: false, status: 502, message: "استجابة المفضلة غير متوقعة." };
    const previousSize = products.size;
    for (const item of items) products.set(item.id, item);
    if (items.length < perPage || products.size === previousSize) return { success: true, status: 200, data: [...products.values()] };
  }
  return { success: false, status: 502, message: "تعذر إكمال تحميل المفضلة." };
}

export async function getWishlist(accessToken: string): Promise<ApiProduct[] | null> {
  const result = await getWishlistResult(accessToken);
  return result.success ? result.data ?? null : null;
}

export async function getAddresses(accessToken: string): Promise<ApiAddress[] | null> {
  return getApiData<ApiAddress[]>("addresses", undefined, accessToken);
}

export async function getAddressLabels(accessToken: string): Promise<Array<{ label: string }> | null> {
  return getApiData<Array<{ label: string }>>("addresses/labels", undefined, accessToken);
}

export async function getCities(accessToken: string): Promise<ApiAddressOption[] | null> {
  return getApiData<ApiAddressOption[]>("cities", { per_page: 100 }, accessToken);
}

export async function getAreas(accessToken: string, cityId: number): Promise<ApiAddressOption[] | null> {
  return getApiData<ApiAddressOption[]>("areas", { city_id: cityId, per_page: 100 }, accessToken);
}

export function productImageUrl(image?: ApiImage | string | null): string | null {
  const candidate = typeof image === "string"
    ? image
    : image?.card?.webp || image?.card?.src || image?.thumb?.webp || image?.thumb?.src || image?.original;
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

/** Largest rendition first, for the hero and the product page. */
export function productDetailImageUrl(image?: ApiImage | null): string | null {
  return productImageUrl(image?.detail?.webp || image?.detail?.src || image);
}

export function productGalleryUrls(product: ApiProduct): string[] {
  return collectGallery(productDetailImageUrl(product.image), product.gallery, productDetailImageUrl);
}
