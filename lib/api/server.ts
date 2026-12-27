import "server-only";
import { randomUUID } from "node:crypto";

export const DEFAULT_PRODUCT_IMAGE_URL = "/images/prod-default.png";
export const DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL = "/images/jar-default.png";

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
  is_in_wishlist?: boolean;
  is_available?: boolean;
  can_review?: boolean;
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
  image?: ApiImage | string | null;
  show_on_home?: boolean;
  products_count?: number;
  children?: ApiCategory[];
};

export type ApiPageItem = {
  id?: number | string;
  title?: string | null;
  name?: string | null;
  label?: string | null;
  description?: string | null;
  body?: string | null;
  text?: string | null;
  content?: string | null;
  icon?: string | null;
  image?: ApiImage | string | null;
  value?: string | number | null;
  number?: string | number | null;
};

export type ApiContentPage = {
  key: string;
  title?: string | null;
  name?: string | null;
  description?: string | null;
  content?: string | null;
  image?: ApiImage | string | null;
  media_type?: string | null;
  media_url?: string | null;
  poster_url?: string | null;
  updated_at?: string | null;
  updated_at_label?: string | null;
  items?: ApiPageItem[] | null;
};

export type ApiPageSummary = {
  key: string;
  name: string;
  kind?: string | null;
  updated_at?: string | null;
};

export type ApiSettings = {
  website_name?: string | null;
  meta_description?: string | null;
  keywords?: string | null;
  website_logo?: ApiImage | string | null;
  favicon?: string | null;
  contact?: {
    site_address?: string | null;
    email?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
  } | null;
  social?: {
    facebook?: string | null;
    x?: string | null;
    instagram?: string | null;
    tiktok?: string | null;
    snapchat?: string | null;
    youtube?: string | null;
  } | null;
};

export type ApiCustomerReview = {
  id: number;
  name: string;
  body: string;
  rating: number;
  sort?: number;
  avatar?: ApiImage | string | null;
  initial?: string | null;
};

export type ApiCartItem = {
  id: number | null;
  product_id: number;
  package_id: number;
  title: string;
  image?: ApiImage | null;
  category?: string | null;
  package_title?: string | null;
  unit_price: number;
  qty: number;
  line_total: number;
  is_available?: boolean;
};

export type ApiCart = {
  items: ApiCartItem[];
  totals: {
    items_count: number;
    units_count: number;
    subtotal: number;
    discount: number;
    delivery_fee: number | null;
    is_free_delivery: boolean;
    total: number;
  };
  coupon?: { code: string; type: string; value: number; discount: number } | null;
  coupon_error?: string | null;
  free_delivery?: { enabled: boolean; threshold: number; remaining: number };
  min_order?: { amount: number; is_met: boolean };
};

export type ApiUserProfile = {
  id: number;
  name: string;
  phone: string;
  phone_local?: string | null;
  email: string;
  counters?: {
    current_orders?: number;
    completed_orders?: number;
    wishlist?: number;
    unread_notifications?: number;
  } | null;
};

export type ApiAddress = {
  id: number;
  label: string;
  city: { id: number; title: string };
  area: { id: number; title: string };
  address: string;
  use_account_phone: boolean;
  recipient_phone?: string | null;
  is_default: boolean;
  delivery_fee?: number | null;
  delivery_eta_label?: string | null;
};

export type ApiAddressOption = { id: number; title: string };

export type ApiPaymentMethod = {
  id: number;
  type: string;
  title: string;
  description?: string | null;
  image?: ApiImage | null;
  sort?: number;
};

export type ApiCheckoutSummary = {
  cart: ApiCart;
  address_id: number | null;
  payment_methods: ApiPaymentMethod[];
  can_place_order: boolean;
  blockers: string[];
};

export type ApiCheckoutOrder = {
  id: number;
  number: string;
  status: string;
  status_label?: string;
  created_at?: { iso?: string; human?: string; time?: string } | null;
  total: number;
  items_count: number;
  city_name?: string | null;
  delivery_eta_label?: string | null;
  payment_status?: string;
  payment_method?: ApiPaymentMethod | null;
  can_cancel?: boolean;
  customer_note?: string | null;
  timeline?: Array<{ status: string; label: string; reached_at?: { iso?: string; human?: string; time?: string } | null }>;
  cancellation?: { reason?: string | null; refund_note?: string | null; cancelled_at?: { human?: string } | null } | null;
  items: Array<{ product_id: number; title: string; image?: ApiImage | null; package_title?: string; qty: number; unit_price: number; line_total: number }>;
  address?: { label?: string; city_name?: string; area_name?: string; address_line?: string; recipient_phone?: string } | null;
  totals?: { subtotal: number; coupon_discount: number; coupon_code?: string | null; delivery_fee: number; total: number };
};

export type ApiOrderSummary = Pick<ApiCheckoutOrder, "id" | "number" | "status" | "status_label" | "created_at" | "total" | "items_count" | "city_name" | "delivery_eta_label">;
export type OrderTab = "all" | "current" | "completed" | "cancelled";
export type ApiOrdersPage = {
  orders: ApiOrderSummary[];
  pagination: { current_page: number; per_page: number; total: number; last_page: number; has_more_pages: boolean };
  counts: Record<OrderTab, number>;
};

export type ApiCheckoutStatus = { status: string; transaction_id?: number; order?: ApiCheckoutOrder | null };
export type ApiCheckoutResult = { type: string; payment_url?: string; token?: string; transaction_id?: number; order?: ApiCheckoutOrder };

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

function apiBaseUrl(): string {
  return (process.env.ALWAAD_API_BASE_URL || "https://alwaad.gamal.inspire-sa.com").replace(/\/+$/, "");
}

type ApiQuery = Record<string, string | number | boolean | undefined>;

async function getApiData<T>(path: string, query?: ApiQuery, accessToken?: string): Promise<T | null> {
  const secret = process.env.ALWAAD_API_SECRET;
  if (!secret) return null;

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }

  const queryString = search.toString();
  const url = `${apiBaseUrl()}/api/v1/${path}${queryString ? `?${queryString}` : ""}`;

  try {
    const headers: Record<string, string> = {
      Accept: "application/json",
      lang: process.env.ALWAAD_API_LANG || "ar",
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
    });
    if (!response.ok) return null;

    const result = (await response.json()) as ApiEnvelope<T>;
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

async function mutateApiData<T>(method: "GET" | "POST" | "PATCH" | "DELETE", path: string, body: unknown, accessToken?: string, idempotencyKey?: string): Promise<ApiMutationResult<T>> {
  const secret = process.env.ALWAAD_API_SECRET;
  if (!secret) {
    return { success: false, status: 500, message: "إعدادات الاتصال بالخادم غير مكتملة." };
  }

  try {
    const headers: Record<string, string> = {
        Accept: "application/json",
        "Content-Type": "application/json",
        lang: process.env.ALWAAD_API_LANG || "ar",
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
    const result = await response.json().catch(() => null) as (Partial<ApiEnvelope<T>> & { errors?: unknown }) | null;

    return {
      success: response.ok && result?.success === true,
      status: response.status,
      message: result?.message || null,
      data: result?.data,
      errors: result?.errors,
      meta: result?.meta,
    };
  } catch {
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

export async function getCategories(): Promise<ApiCategory[] | null> {
  return getApiData<ApiCategory[]>("categories");
}

export async function getPage(key: string): Promise<ApiContentPage | null> {
  return getApiData<ApiContentPage>(`pages/${encodeURIComponent(key)}`);
}

export async function getPages(): Promise<ApiPageSummary[] | null> {
  return getApiData<ApiPageSummary[]>("pages");
}

export async function getSettings(): Promise<ApiSettings | null> {
  return getApiData<ApiSettings>("settings");
}

export async function getCustomerReviews(): Promise<ApiCustomerReview[] | null> {
  return getApiData<ApiCustomerReview[]>("reviews");
}

export async function getCart(accessToken: string): Promise<ApiCart | null> {
  return getApiData<ApiCart>("cart", undefined, accessToken);
}

export async function getCheckoutSummary(accessToken: string, addressId?: number, couponCode?: string): Promise<ApiCheckoutSummary | null> {
  const summary = await getApiData<ApiCheckoutSummary>("checkout/summary", { address_id: addressId, coupon_code: couponCode }, accessToken);
  if (summary?.cart?.items) {
    summary.cart.items = summary.cart.items.map(item => ({ ...item, image: { original: productImageUrl(item.image) } }));
  }
  return summary;
}

export async function getCheckoutStatus(accessToken: string, token: string): Promise<ApiCheckoutStatus | null> {
  return getApiData<ApiCheckoutStatus>(`checkout/${encodeURIComponent(token)}/status`, undefined, accessToken);
}

export async function getOrder(accessToken: string, id: number): Promise<ApiCheckoutOrder | null> {
  return getApiData<ApiCheckoutOrder>(`orders/${id}`, undefined, accessToken);
}

export async function getOrders(accessToken: string, tab: OrderTab, page: number): Promise<ApiOrdersPage | null> {
  const secret = process.env.ALWAAD_API_SECRET;
  if (!secret) return null;
  try {
    const query = new URLSearchParams({ tab, page: String(page), per_page: "10" });
    const response = await fetch(`${apiBaseUrl()}/api/v1/orders?${query}`, {
      headers: { Accept: "application/json", lang: process.env.ALWAAD_API_LANG || "ar", secret, Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const result = await response.json() as ApiEnvelope<ApiOrderSummary[]> & { meta?: { pagination?: ApiOrdersPage["pagination"]; counts?: ApiOrdersPage["counts"] } };
    if (!result.success || !Array.isArray(result.data)) return null;
    return {
      orders: result.data,
      pagination: result.meta?.pagination ?? { current_page: page, per_page: 10, total: result.data.length, last_page: page, has_more_pages: false },
      counts: result.meta?.counts ?? { all: 0, current: 0, completed: 0, cancelled: 0 },
    };
  } catch {
    return null;
  }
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

export async function getMyProfile(accessToken: string): Promise<ApiUserProfile | null> {
  return getApiData<ApiUserProfile>("users/me", undefined, accessToken);
}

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
