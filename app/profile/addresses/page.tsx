import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import {
  getAddresses,
  getAddressLabels,
  getAreas,
  getCities,
  getMyProfile,
  type ApiAddress,
  type ApiAddressOption,
} from "@/lib/api/server";

export const metadata: Metadata = { title: "العناوين | الوعد" };

export default async function ProfileAddressesPage({ searchParams }: { searchParams: Promise<{ from?: string; coupon?: string }> }) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) redirect("/auth?next=/profile/addresses");
  const query = await searchParams;
  const fromCheckout = query.from === "checkout";
  const checkoutHref = query.coupon ? `/checkout?coupon=${encodeURIComponent(query.coupon)}` : "/checkout";

  const [addresses, cities, labels, profile] = await Promise.all([
    getAddresses(token),
    getCities(token),
    getAddressLabels(token),
    getMyProfile(token),
  ]);

  if (addresses === null) {
    return (
      <SiteShell nav="solid" outside={<Outside labels={[]} cities={[]} areas={[]} profilePhone="" />}>
        <main><section className="profile_sec auth_sec section bg_light"><div className="container text-center">
          <h1 className="color_primary">تعذر تحميل عناوينك</h1>
          <p>تأكد من اتصالك وحاول تحديث الصفحة.</p>
        </div></section></main>
      </SiteShell>
    );
  }

  const cityOptions = cities ?? [];
  const firstCityAreas = cityOptions[0] ? (await getAreas(token, cityOptions[0].id)) ?? [] : [];
  const firstInitial = profile?.name.trim().charAt(0) || "م";
  const phoneLocal = profile?.phone_local || profile?.phone?.replace(/^966/, "") || "";
  const phoneDisplay = phoneLocal ? (phoneLocal.startsWith("0") ? phoneLocal : `0${phoneLocal}`) : "";

  return (
    <SiteShell
      nav="solid"
      outside={<Outside labels={labels ?? []} cities={cityOptions} areas={firstCityAreas} profilePhone={phoneDisplay} />}
    >
      <main>
        <section className="breadcrumb_pg pt-5 pb-0 bg_light">
          <div className="container"><div className="d-flex align-items-center gx-3">
            <a href="/" className="mx-3">الرئيسية</a><span>/</span><span className="mx-3 color_secondary">الملف الشخصي</span>
          </div></div>
        </section>

        <section className="profile_sec auth_sec section bg_light">
          <div className="container"><div className="row g-4 align-items-start">
            <div className="col-lg-4 col-xl-3">
              <aside className="profile_sidebar">
                <div className="profile_user">
                  <div className="profile_avatar" id="profileAvatar">{firstInitial}</div>
                  <div className="profile_user_info">
                    <h2 id="sidebarUserName">{profile?.name || ""}</h2>
                    <p id="sidebarUserEmail">{profile?.email || ""}</p>
                  </div>
                </div>
                <nav className="profile_menu" aria-label="قائمة الحساب">
                  <a className="profile_menu_link" href="/profile" data-profile-nav="personalInfo"><i className="fa-light fa-user"></i><span>حسابي</span></a>
                  <a className="profile_menu_link" href="/profile/orders"><i className="fa-light fa-box"></i><span>طلباتي</span></a>
                  <a className="profile_menu_link active" href="/profile/addresses"><i className="fa-light fa-location-dot"></i><span>عناويني</span></a>
                  <a className="profile_menu_link" href="/profile/wishlist"><i className="fa-light fa-heart"></i><span>المفضلة</span>{Boolean(profile?.counters?.wishlist) && <span className="profile_badge">{profile?.counters?.wishlist}</span>}</a>
                  <a className="profile_menu_link" href="/profile/notifications"><i className="fa-light fa-bell"></i><span>الإشعارات</span>{Boolean(profile?.counters?.unread_notifications) && <span className="profile_badge profile_badge_gold">{profile?.counters?.unread_notifications}</span>}</a>
                </nav>
                <a href="#" className="profile_logout" data-bs-toggle="modal" data-bs-target="#logoutModal"><i className="fa-light fa-arrow-right-from-bracket"></i><span>تسجيل الخروج</span></a>
              </aside>
            </div>

            <div className="col-lg-8 col-xl-9">
              <div className="profile_addresses_content">
                {fromCheckout && <p><a className="butn primary_border_butn" href={checkoutHref}>العودة لإتمام الطلب</a></p>}
                <div className="addresses_hint"><span className="addresses_hint_icon"><i className="fa-light fa-circle-info"></i></span><p>العنوان الافتراضي هو العنوان الذي سيتم اختياره تلقائيًا عند إتمام الطلب.</p></div>
                <div className="addresses_grid" id="addressesGrid">
                  {addresses.length ? addresses.map((address, index) => <AddressCard key={address.id} address={address} index={index} />) : (
                    <div className="addresses_empty"><i className="fa-light fa-location-dot"></i><p>مافيش عناوين محفوظة لسه.</p></div>
                  )}
                  <button type="button" className="address_add_card" data-address-action="add" data-bs-toggle="modal" data-bs-target="#addAddressModal">
                    <span className="address_add_icon"><i className="fa-light fa-plus"></i></span>
                    <strong>إضافة عنوان جديد</strong><span>أضف عنوانًا آخر لتسهيل طلباتك القادمة</span>
                  </button>
                </div>
                <p className="profile_form_message" id="addressesMessage" hidden></p>
              </div>
            </div>
          </div></div>
        </section>
      </main>
    </SiteShell>
  );
}

function AddressCard({ address, index }: { address: ApiAddress; index: number }) {
  const phone = address.recipient_phone || "";
  const phoneLocal = phone.replace(/\D/g, "").replace(/^966/, "0");
  const labelIcon = /عمل|work/i.test(address.label) ? "fa-cube" : /أهل|family/i.test(address.label) ? "fa-house-user" : "fa-house";

  return (
    <article
      className={`address_card${address.is_default ? " address_card_default" : ""}`}
      data-address-card=""
      data-address-id={address.id}
      data-address-label={address.label}
      data-address-city-id={address.city.id}
      data-address-area-id={address.area.id}
      data-address-text={address.address}
      data-address-use-account-phone={String(address.use_account_phone)}
      data-address-recipient-phone={address.recipient_phone || ""}
      data-address-is-default={String(address.is_default)}
    >
      <div className="address_card_top">
        <div className="address_card_identity"><span className="address_card_icon"><i className={`fa-light ${labelIcon}`}></i></span>
          <div className="address_card_title"><h2>{address.label}</h2>
            {address.is_default ? <span className="address_default_badge"><i className="fa-solid fa-check"></i> افتراضي</span> : <span className="address_type_label">عنوان محفوظ</span>}
          </div>
        </div>
        <span className="address_card_number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="address_card_body">
        <p className="address_city"><i className="fa-light fa-location-dot"></i><span>{address.city.title}، {address.area.title}</span></p>
        <p className="address_street">{address.address}</p>
        <div className="address_recipient"><span className="address_recipient_icon"><i className="fa-light fa-phone"></i></span>
          <div><span className="address_meta_label">جوال المستلم</span>
            {phoneLocal ? <a href={`tel:${phoneLocal}`} dir="ltr">{phoneLocal}</a> : <span>رقم الحساب</span>}
          </div>
        </div>
      </div>
      {(address.delivery_fee != null || address.delivery_eta_label) && <div className="address_card_shipping">
        {address.delivery_fee != null && <div className="address_shipping_item"><span>رسوم التوصيل</span><strong>{Number(address.delivery_fee).toFixed(2)} ر.س</strong></div>}
        {address.delivery_fee != null && address.delivery_eta_label && <span className="address_shipping_divider"></span>}
        {address.delivery_eta_label && <div className="address_shipping_item"><span>المدة المتوقعة</span><strong>{address.delivery_eta_label}</strong></div>}
      </div>}
      <div className="address_card_actions">
        <button type="button" className="address_action_btn address_edit_btn" data-address-action="edit" data-bs-toggle="modal" data-bs-target="#addAddressModal"><i className="fa-light fa-pen-to-square"></i><span>تعديل</span></button>
        {!address.is_default && <button type="button" className="address_action_btn address_default_btn" data-address-action="set-default"><i className="fa-light fa-check-circle"></i><span>تعيين كافتراضي</span></button>}
        <button type="button" className="address_action_btn address_delete_btn" data-address-action="delete"><i className="fa-light fa-trash-can"></i><span>حذف</span></button>
      </div>
    </article>
  );
}

function Outside({ labels, cities, areas, profilePhone }: { labels: Array<{ label: string }>; cities: ApiAddressOption[]; areas: ApiAddressOption[]; profilePhone: string }) {
  return (
    <>
      <div className="modal fade address_modal" id="addAddressModal" tabIndex={-1} aria-labelledby="addAddressModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable"><div className="modal-content">
          <div className="address_modal_header"><h2 id="addAddressModalLabel">إضافة عنوان جديد</h2><button type="button" className="address_modal_close" data-bs-dismiss="modal" aria-label="إغلاق"><i className="fa-light fa-xmark"></i></button></div>
          <div className="address_modal_body">
            <form id="addAddressForm">
              <input type="hidden" id="addressId" />
              <div className="address_form_group address_name_group">
                <label htmlFor="addressName" className="address_form_label">اسم العنوان</label>
                <div className="address_name_options">{labels.map(({ label }) => <button key={label} type="button" className="address_name_option" data-address-name={label}>{label}</button>)}</div>
                <input type="text" className="form-control address_form_control" id="addressName" name="label" placeholder="مثال: المنزل، العمل" required />
              </div>
              <div className="address_form_row">
                <div className="address_form_group"><label htmlFor="addressCity" className="address_form_label">المدينة</label><div className="address_select_wrap">
                  <select className="form-select address_form_control" id="addressCity" name="city_id" required defaultValue=""><option value="" disabled>اختر المدينة</option>{cities.map(city => <option key={city.id} value={city.id}>{city.title}</option>)}</select>
                </div></div>
                <div className="address_form_group"><label htmlFor="addressDistrict" className="address_form_label">الحي</label><div className="address_select_wrap">
                  <select className="form-select address_form_control" id="addressDistrict" name="area_id" required defaultValue=""><option value="" disabled>اختر الحي</option>{areas.map(area => <option key={area.id} value={area.id}>{area.title}</option>)}</select>
                </div></div>
              </div>
              <div className="address_shipping_info"><p>تُحدَّد رسوم التوصيل والمدة بعد حفظ العنوان.</p></div>
              <div className="address_form_group"><label htmlFor="addressDetails" className="address_form_label">العنوان التفصيلي</label><input type="text" className="form-control address_form_control" id="addressDetails" name="address" placeholder="الشارع، رقم المبنى، الدور، علامة مميزة" required /></div>
              <div className="address_phone_box">
                <label className="address_phone_toggle" htmlFor="sameAccountPhone"><span className="address_switch"><input type="checkbox" id="sameAccountPhone" name="use_account_phone" defaultChecked /><span className="address_switch_slider"></span></span>
                  <span className="address_phone_toggle_text"><strong>هل جوال المستلم هو نفس رقم الجوال المسجّل في الحساب؟</strong><span dir="ltr">{profilePhone || ""}</span></span>
                </label>
                <div className="address_recipient_phone_field" hidden><label htmlFor="addressRecipientPhone" className="address_form_label">جوال المستلم</label><input type="tel" className="form-control address_form_control" id="addressRecipientPhone" name="recipient_phone" placeholder="05XXXXXXXX" inputMode="tel" dir="ltr" /></div>
              </div>
              <label className="address_default_checkbox" htmlFor="setAddressDefault"><input type="checkbox" id="setAddressDefault" name="is_default" /><span className="address_custom_checkbox"><i className="fa-solid fa-check"></i></span><span>تعيين كعنوان افتراضي</span></label>
              <p className="profile_form_message" id="addressFormMessage" hidden></p>
            </form>
          </div>
          <div className="address_modal_footer"><button type="button" className="address_modal_btn address_modal_cancel" data-bs-dismiss="modal">إلغاء</button><button type="submit" form="addAddressForm" className="address_modal_btn address_modal_save"><i className="fa-light fa-check"></i><span>حفظ العنوان</span></button></div>
        </div></div>
      </div>
      <div className="modal fade logout_modal" id="logoutModal" tabIndex={-1} aria-labelledby="logoutModalLabel" aria-hidden="true"><div className="modal-dialog modal-dialog-centered"><div className="modal-content"><div className="logout_modal_body">
        <button type="button" className="logout_modal_close" data-bs-dismiss="modal" aria-label="إغلاق"><i className="fa-light fa-xmark"></i></button><div className="logout_modal_icon"><i className="fa-light fa-arrow-right-from-bracket"></i></div><h2 id="logoutModalLabel">هل تريد تسجيل الخروج؟</h2><p>هل أنت متأكد من تسجيل الخروج من حسابك؟</p>
        <div className="logout_modal_actions"><button type="button" className="logout_modal_btn logout_modal_cancel" data-bs-dismiss="modal">إلغاء</button><button type="button" className="logout_modal_btn logout_modal_confirm" id="confirmLogout"><span>تسجيل الخروج</span><i className="fa-light fa-arrow-left"></i></button></div>
      </div></div></div></div>
    </>
  );
}
