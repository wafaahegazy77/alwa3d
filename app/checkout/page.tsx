import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Checkout from "@/components/Checkout";
import { getAddresses, getCheckoutSummary } from "@/lib/api/server";

export const metadata: Metadata = { title: "إتمام الطلب | الوعد" };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ coupon?: string }> }) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) redirect("/auth?next=/checkout");
  const coupon = (await searchParams).coupon?.trim() || "";
  const addresses = await getAddresses(token);
  if (!addresses) {
    return <SiteShell nav="solid"><main className="container section text-center"><h1>تعذر تحميل عناوين التوصيل</h1><a href="/checkout">إعادة المحاولة</a></main></SiteShell>;
  }
  const selectedAddress = addresses.find(address => address.is_default) ?? addresses[0];
  const summary = await getCheckoutSummary(token, selectedAddress?.id, coupon || undefined);
  if (!summary) {
    return <SiteShell nav="solid"><main className="container section text-center"><h1>تعذر تحميل ملخص الطلب</h1><a href="/cart">العودة للسلة</a></main></SiteShell>;
  }

  return <SiteShell nav="solid"><Checkout addresses={addresses} initialSummary={summary} initialAddressId={selectedAddress?.id ?? null} initialCoupon={coupon} /></SiteShell>;
}
