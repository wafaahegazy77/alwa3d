import { DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL, productImageUrl, type ApiCategory, type ApiProduct } from "@/lib/api/server";
import { formatPrice } from "@/lib/utils/price";
import ProductIndex from "./ProductIndex/ProductIndex";

export default function AllProducts({ products, categories }: {
  products: ApiProduct[] | null;
  categories: ApiCategory[] | null;
}) {
  const rows = products?.map((product) => {
    const price = product.starting_price ?? product.packages?.[0]?.price;
    return {
      id: product.id,
      title: product.title,
      category: product.sub_category?.title || product.main_category?.title || "",
      groupId: product.main_category?.id ?? null,
      // Formatted here so server and browser number data cannot disagree.
      price: price == null ? null : formatPrice(price),
      image: productImageUrl(product.image) || DEFAULT_ALL_PRODUCTS_PREVIEW_IMAGE_URL,
    };
  }) ?? null;

  return <ProductIndex rows={rows} categories={(categories ?? []).map(({ id, title }) => ({ id, title }))} />;
}
