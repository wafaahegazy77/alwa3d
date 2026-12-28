import type { ApiProduct } from "@/lib/api/types";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductGrid({ products }: { products: ApiProduct[] }) {
  if (products.length === 0) {
    return <p className="py-5 text-center">لا توجد منتجات مطابقة.</p>;
  }

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-lg-4 col-md-6" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
