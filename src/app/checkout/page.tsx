import type { Metadata } from "next";
import Checkout from "@/components/checkout/Checkout/Checkout";
import SiteShell from "@/components/layout/SiteShell/SiteShell";
import Breadcrumb from "@/components/shared/ui/Breadcrumb/Breadcrumb";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getAddresses, getCheckoutSummary, getPaymentMethods } from "@/lib/api/server";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "إتمام الطلب | الوعد" };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ coupon?: string }> }) {
  const coupon = (await searchParams).coupon?.trim() || "";
  const path = `/checkout${coupon ? `?coupon=${encodeURIComponent(coupon)}` : ""}`;
  const token = await requireSession(path);
  const addresses = await getAddresses(token);
  const selected = addresses?.find((address) => address.is_default) ?? addresses?.[0];
  const [summary, methods] = addresses
    ? await Promise.all([getCheckoutSummary(token, selected?.id, coupon || undefined), getPaymentMethods()])
    : [null, null];
  if (summary && methods) {
    summary.payment_methods = summary.payment_methods.map((method) => ({ ...methods.find((item) => item.id === method.id), ...method }));
  }

  return (
    <SiteShell nav="solid">
      <main>
        <Breadcrumb items={[{ label: "سلة التسوق", href: "/cart" }, { label: "إنهاء الطلب" }]} />
        {addresses && summary
          ? <Checkout addresses={addresses} initialSummary={summary} initialAddressId={selected?.id ?? null} initialCoupon={coupon} />
          : <section className="section bg_light"><div className="container"><LoadError title={addresses ? "تعذر تحميل ملخص الطلب" : "تعذر تحميل عناوين التوصيل"} retryHref={path} text="لم يُنشأ أي طلب. حاول مرة أخرى." /></div></section>}
      </main>
    </SiteShell>
  );
}
