import type { ApiContentPage, ApiPageItem } from "@/lib/api/types";
import { itemDescription, itemTitle } from "@/lib/utils/text";
import type { FeatureItem } from "./Features";

/** Approved copy, used only when the CMS "why" page has no items. */
const FALLBACK: ApiPageItem[] = [
  { id: "quality", title: "جودة مختارة", description: "منتجات منتقاة بعناية من الأعشاب والبهارات والحبوب والبذور." },
  { id: "packages", title: "عبوات تناسبك", description: "أحجام متعددة لكل منتج، من العبوة الصغيرة حتى الكميات الكبيرة." },
  { id: "delivery", title: "توصيل لجميع المدن", description: "نوصل طلبك إلى باب بيتك في كل مدن المملكة بسرعة وأمان." },
  { id: "payment", title: "دفع إلكتروني آمن", description: "ادفع بمدى أو فيزا أو ماستركارد أو Apple Pay." },
];

export function featureItems(page: ApiContentPage | null): FeatureItem[] {
  const items = page?.items?.length ? page.items : FALLBACK;
  return items.map((item) => ({ item, title: itemTitle(item), description: itemDescription(item) }));
}
