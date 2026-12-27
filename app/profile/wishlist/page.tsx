import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import LogoutButton from "@/components/LogoutButton";
import { ApiProductCard } from "@/components/ApiProductGrid";
import { getMyProfile, getWishlist } from "@/lib/api/server";

export const metadata: Metadata = { title: "المفضلة | الوعد" };

export default async function ProfileWishlistPage() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) redirect("/auth?next=/profile/wishlist");
  const [profile, products] = await Promise.all([getMyProfile(token), getWishlist(token)]);
  return <SiteShell nav="solid"><main>
    <section className="breadcrumb_pg pt-5 pb-0 bg_light"><div className="container">
      <div className="d-flex align-items-center gx-3"><a href="/" className="mx-3">الرئيسية</a><span>/</span><a href="/profile" className="mx-3">الملف الشخصي</a><span>/</span><span className="color_secondary">المفضلة</span></div>
    </div></section>
    <section className="profile_sec auth_sec section bg_light"><div className="container"><div className="row g-4 align-items-start">
      <div className="col-lg-4 col-xl-3"><aside className="profile_sidebar">
        <div className="profile_user"><div className="profile_avatar">{profile?.name?.trim().charAt(0) || "م"}</div><div className="profile_user_info"><h2>{profile?.name || "حسابي"}</h2><p>{profile?.email || ""}</p></div></div>
        <nav className="profile_menu" aria-label="قائمة الحساب">
          <a className="profile_menu_link" href="/profile"><i className="fa-light fa-user"/><span>حسابي</span></a>
          <a className="profile_menu_link" href="/profile/orders"><i className="fa-light fa-box"/><span>طلباتي</span></a>
          <a className="profile_menu_link" href="/profile/addresses"><i className="fa-light fa-location-dot"/><span>عناويني</span></a>
          <a className="profile_menu_link active" href="/profile/wishlist"><i className="fa-light fa-heart"/><span>المفضلة</span>{Boolean(profile?.counters?.wishlist) && <span className="profile_badge">{profile?.counters?.wishlist}</span>}</a>
          <a className="profile_menu_link" href="/profile/notifications"><i className="fa-light fa-bell"/><span>الإشعارات</span>{Boolean(profile?.counters?.unread_notifications) && <span className="profile_badge profile_badge_gold">{profile?.counters?.unread_notifications}</span>}</a>
        </nav><LogoutButton />
      </aside></div>
      <div className="col-lg-8 col-xl-9"><div className="profile_fav_content productsCards_sec">
        <h1 className="section_title mb-4">المفضلة</h1>
        {products === null ? <div role="alert"><p>تعذر تحميل المفضلة.</p><a href="/profile/wishlist" className="butn primary_border_butn">إعادة المحاولة</a></div>
          : products.length === 0 ? <div className="text-center py-5"><p>لم تضف أي منتجات إلى المفضلة بعد.</p><a href="/products" className="butn primary_border_butn">تصفح المنتجات</a></div>
          : <div className="row g-3">{products.map(product => <div className="col-lg-4 col-md-6" key={product.id}><ApiProductCard product={product} /></div>)}</div>}
      </div></div>
    </div></div></section>
  </main></SiteShell>;
}
