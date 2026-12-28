/** Response shapes of the store API, as documented in the OpenAPI file. */
export type ApiImage = {
  original?: string | null;
  thumb?: { webp?: string | null; src?: string | null } | null;
  card?: { webp?: string | null; src?: string | null } | null;
  detail?: { webp?: string | null; src?: string | null } | null;
};

/** Gallery entries wrap the image, and the backend can send entries with no usable source. */
export type ApiGalleryItem = {
  id: number;
  sort?: number | null;
  image?: ApiImage | null;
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
  gallery?: ApiGalleryItem[] | null;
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
