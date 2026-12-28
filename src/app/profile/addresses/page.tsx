import type { Metadata } from "next";
import AddressBook from "@/components/profile/addresses/AddressBook/AddressBook";
import styles from "@/components/profile/addresses/styles/Addresses.module.scss";
import ProfileLayout from "@/components/profile/layout/ProfileLayout/ProfileLayout";
import LoadError from "@/components/shared/ui/LoadError/LoadError";
import { getAddresses, getAddressLabels, getCities, getMyProfile } from "@/lib/api/server";
import { requireSession } from "@/lib/session";
import { scoped } from "@/lib/utils/cx";

export const metadata: Metadata = { title: "العناوين | الوعد" };

const cx = scoped(styles);

export default async function ProfileAddressesPage({ searchParams }: { searchParams: Promise<{ from?: string; coupon?: string }> }) {
  const token = await requireSession("/profile/addresses");
  const { from, coupon } = await searchParams;
  const [addresses, cities, labels, profile] = await Promise.all([
    getAddresses(token), getCities(token), getAddressLabels(token), getMyProfile(token),
  ]);
  const local = profile?.phone_local || profile?.phone?.replace(/^966/, "") || "";

  return (
    <ProfileLayout active="addresses" profile={profile}>
      <div className={cx("profile_addresses_content")}>
        <h1 className="visually-hidden">عناويني</h1>
        {from === "checkout" && <a className="butn primary_border_butn mb-3" href={coupon ? `/checkout?coupon=${encodeURIComponent(coupon)}` : "/checkout"}>العودة لإتمام الطلب</a>}
        <div className={cx("addresses_hint")}>
          <span className={cx("addresses_hint_icon")}><i className="fa-light fa-circle-info" aria-hidden="true" /></span>
          <p>العنوان الافتراضي هو العنوان الذي سيتم اختياره تلقائيًا عند إتمام الطلب.</p>
        </div>
        {addresses === null ? <LoadError title="تعذر تحميل عناوينك" retryHref="/profile/addresses" />
          : <AddressBook addresses={addresses} cities={cities ?? []} labels={(labels ?? []).map((item) => item.label)}
            accountPhone={local && !local.startsWith("0") ? `0${local}` : local} />}
      </div>
    </ProfileLayout>
  );
}
