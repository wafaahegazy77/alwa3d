"use client";

import { useEffect, useState } from "react";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { useSubmit } from "@/hooks/useSubmit";
import type { ApiAddress, ApiAddressOption } from "@/lib/api/types";
import { loadAreas, saveAddress } from "@/lib/services/profile";
import { errorText } from "@/lib/services/request";
import { scoped } from "@/lib/utils/cx";
import { toApiPhone } from "@/lib/utils/phone.mjs";
import styles from "../styles/Addresses.module.scss";

const cx = scoped(styles);
type Areas = { status: "idle" | "loading" | "ready" | "failed"; items: ApiAddressOption[]; error?: string };

export default function AddressForm({ address, cities, labels, accountPhone, onBusy, onCancel, onSaved }: {
  address: ApiAddress | null;
  cities: ApiAddressOption[];
  labels: string[];
  accountPhone: string;
  onBusy: (busy: boolean) => void;
  onCancel: () => void;
  onSaved: (message: string) => void;
}) {
  const [label, setLabel] = useState(address?.label ?? "");
  const [cityId, setCityId] = useState(address?.city.id ?? 0);
  const [areaId, setAreaId] = useState(address?.area.id ?? 0);
  const [details, setDetails] = useState(address?.address ?? "");
  const [sameNumber, setSameNumber] = useState(address?.use_account_phone ?? true);
  const [recipient, setRecipient] = useState(address && !address.use_account_phone ? address.recipient_phone ?? "" : "");
  const [isDefault, setIsDefault] = useState(address?.is_default ?? false);
  const [areas, setAreas] = useState<Areas>({ status: "idle", items: [] });
  const [attempt, setAttempt] = useState(0);
  const { busy, error, submit } = useSubmit();

  useEffect(() => { onBusy(busy); }, [busy, onBusy]);

  // Changing the city quickly cancels the previous list, so areas always match the city.
  useEffect(() => {
    if (!cityId) return;
    const controller = new AbortController();
    setAreas({ status: "loading", items: [] });
    loadAreas(cityId, controller.signal)
      .then((items) => setAreas({ status: "ready", items }))
      .catch((reason) => { if (!controller.signal.aborted) setAreas({ status: "failed", items: [], error: errorText(reason, "تعذر تحميل الأحياء.") }); });
    return () => controller.abort();
  }, [cityId, attempt]);

  const areaPrompt = { idle: "اختر المدينة أولًا", loading: "جارٍ تحميل الأحياء…", ready: areas.items.length ? "اختر الحي" : "لا توجد أحياء متاحة", failed: "تعذر تحميل الأحياء" }[areas.status];

  return (
    <form method="post" onSubmit={(event) => {
      event.preventDefault();
      void submit(async () => {
        const reply = await saveAddress({
          label: label.trim(), city_id: cityId, area_id: areaId, address: details.trim(), use_account_phone: sameNumber,
          ...(sameNumber ? {} : { recipient_phone: toApiPhone(recipient) }), is_default: isDefault,
        }, address?.id);
        onSaved(reply.message || "تم حفظ العنوان.");
      });
    }}>
      <div className={cx("address_modal_header")}>
        <h2 id="addressFormTitle">{address ? "تعديل العنوان" : "إضافة عنوان جديد"}</h2>
        <button type="button" className={cx("address_modal_close")} aria-label="إغلاق" disabled={busy} onClick={onCancel}><i className="fa-light fa-xmark" aria-hidden="true" /></button>
      </div>
      <div className={cx("address_modal_body")}>
        <div className={cx("address_form_group address_name_group")}>
          <label htmlFor="addressName" className={cx("address_form_label")}>اسم العنوان</label>
          {!!labels.length && <div className={cx("address_name_options")}>{labels.map((option) => (
            <button key={option} type="button" className={cx("address_name_option", label === option && "active")} aria-pressed={label === option} onClick={() => setLabel(option)}>{option}</button>
          ))}</div>}
          <input type="text" className={cx("form-control address_form_control")} id="addressName" placeholder="مثال: المنزل، العمل" required value={label} onChange={(event) => setLabel(event.target.value)} />
        </div>
        <div className={cx("address_form_row")}>
          <div className={cx("address_form_group")}>
            <label htmlFor="addressCity" className={cx("address_form_label")}>المدينة</label>
            <div className={cx("address_select_wrap")}>
              <select className={cx("form-select address_form_control")} id="addressCity" required value={cityId || ""} onChange={(event) => { setCityId(Number(event.target.value)); setAreaId(0); }}>
                <option value="" disabled>{cities.length ? "اختر المدينة" : "تعذر تحميل المدن"}</option>
                {cities.map((city) => <option key={city.id} value={city.id}>{city.title}</option>)}
              </select>
            </div>
          </div>
          <div className={cx("address_form_group")}>
            <label htmlFor="addressArea" className={cx("address_form_label")}>الحي</label>
            <div className={cx("address_select_wrap")}>
              <select className={cx("form-select address_form_control")} id="addressArea" required disabled={areas.status !== "ready" || !areas.items.length}
                value={areas.items.some((area) => area.id === areaId) ? areaId : ""} onChange={(event) => setAreaId(Number(event.target.value))}>
                <option value="" disabled>{areaPrompt}</option>
                {areas.items.map((area) => <option key={area.id} value={area.id}>{area.title}</option>)}
              </select>
            </div>
          </div>
        </div>
        {areas.status === "failed" && <p className="text-danger" role="alert">{areas.error} <button type="button" className="text-decoration-underline" onClick={() => setAttempt(attempt + 1)}>إعادة المحاولة</button></p>}
        <div className={cx("address_shipping_info")}><p>تُحدَّد رسوم التوصيل والمدة بعد حفظ العنوان.</p></div>
        <div className={cx("address_form_group")}>
          <label htmlFor="addressDetails" className={cx("address_form_label")}>العنوان التفصيلي</label>
          <input type="text" className={cx("form-control address_form_control")} id="addressDetails" placeholder="الشارع، رقم المبنى، الدور، علامة مميزة" required value={details} onChange={(event) => setDetails(event.target.value)} />
        </div>
        <div className={cx("address_phone_box")}>
          <label className={cx("address_phone_toggle")}>
            <span className={cx("address_switch")}><input type="checkbox" checked={sameNumber} onChange={(event) => setSameNumber(event.target.checked)} /><span className={cx("address_switch_slider")} /></span>
            <span className={cx("address_phone_toggle_text")}><strong>هل جوال المستلم هو نفس رقم الجوال المسجّل في الحساب؟</strong><span dir="ltr">{accountPhone}</span></span>
          </label>
          {!sameNumber && <div className={cx("address_recipient_phone_field")}>
            <label htmlFor="addressRecipientPhone" className={cx("address_form_label")}>جوال المستلم</label>
            <input type="tel" className={cx("form-control address_form_control")} id="addressRecipientPhone" placeholder="05XXXXXXXX" inputMode="tel" dir="ltr" required value={recipient} onChange={(event) => setRecipient(event.target.value)} />
          </div>}
        </div>
        <label className={cx("address_default_checkbox")}>
          <input type="checkbox" checked={isDefault} onChange={(event) => setIsDefault(event.target.checked)} />
          <span className={cx("address_custom_checkbox")}><i className="fa-solid fa-check" aria-hidden="true" /></span><span>تعيين كعنوان افتراضي</span>
        </label>
        <FormMessage error={error} />
      </div>
      <div className={cx("address_modal_footer")}>
        <button type="button" className={cx("address_modal_btn address_modal_cancel")} disabled={busy} onClick={onCancel}>إلغاء</button>
        <button type="submit" className={cx("address_modal_btn address_modal_save")} disabled={busy}><i className="fa-light fa-check" aria-hidden="true" /><span>{busy ? "جارٍ الحفظ…" : "حفظ العنوان"}</span></button>
      </div>
    </form>
  );
}
