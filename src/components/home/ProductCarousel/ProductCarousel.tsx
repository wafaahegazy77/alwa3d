import CarouselSection from "@/components/shared/ui/CarouselSection/CarouselSection";
import type { CarouselReveal } from "@/components/shared/ui/CarouselSection/carouselReveals";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import type { ApiProduct } from "@/lib/api/types";

export default function ProductCarousel({ title, description, emptyText, reveal, products }: {
  title: string;
  description: string;
  emptyText: string;
  reveal: CarouselReveal;
  products: ApiProduct[] | null;
}) {
  return (
    <CarouselSection title={title} description={description} reveal={reveal} light>
      {products === null ? <p className="text-center" role="status">تعذر تحميل المنتجات الآن.</p>
        : products.length === 0 ? <p className="text-center">{emptyText}</p>
        : products.map((product) => <ProductCard product={product} key={product.id} />)}
    </CarouselSection>
  );
}
