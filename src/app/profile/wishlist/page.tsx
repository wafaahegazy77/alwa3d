import type { Metadata } from "next";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import ProfileLayout from "@/components/profile/layout/ProfileLayout/ProfileLayout";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getMyProfile, getWishlist } from "@/lib/api/server";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "المفضلة | الوعد" };

export default async function ProfileWishlistPage() {
  const token = await requireSession("/profile/wishlist");
  const [profile, products] = await Promise.all([getMyProfile(token), getWishlist(token)]);
  return (
    <ProfileLayout active="wishlist" profile={profile}>
      <h1 className="color_primary fsz-30 fw-700 mb-4">المفضلة</h1>
      {products === null ? <LoadError title="تعذر تحميل المفضلة" retryHref="/profile/wishlist" />
        : products.length === 0 ? <div className="text-center py-5"><p className="mb-3">لم تضف أي منتجات إلى المفضلة بعد.</p><a href="/products" className="butn primary_border_butn mx-auto">تصفح المنتجات</a></div>
        : <div className="row g-3">{products.map((product) => <div className="col-lg-4 col-md-6" key={product.id}><ProductCard product={product} /></div>)}</div>}
    </ProfileLayout>
  );
}
