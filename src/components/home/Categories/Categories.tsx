import CarouselSection from "@/components/shared/ui/CarouselSection/CarouselSection";
import type { ApiCategory } from "@/lib/api/types";
import { categoryImage } from "@/lib/catalog/categoryImage";
import CategoryCard from "@/components/shared/catalog/CategoryCard/CategoryCard";

export default function Categories({ categories }: { categories: ApiCategory[] | null }) {
  return (
    <CarouselSection id="categories" title="تسوّق حسب التصنيف" description="اختر القسم وتصفّح منتجاته مباشرة." reveal="rise">
      {categories === null ? <p className="text-center" role="status">تعذر تحميل التصنيفات الآن.</p>
        : categories.length === 0 ? <p className="text-center">لا توجد تصنيفات متاحة حاليًا.</p>
        : categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} image={categoryImage(category, index)} />
        ))}
    </CarouselSection>
  );
}
