"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Dialog from "@/components/shared/ui/Dialog/Dialog";
import { useSubmit } from "@/hooks/useSubmit";
import type { ApiAddress, ApiAddressOption } from "@/lib/api/types";
import { deleteAddress, setDefaultAddress } from "@/lib/services/profile";
import { scoped } from "@/lib/utils/cx";
import AddressForm from "../AddressForm/AddressForm";
import styles from "../styles/Addresses.module.scss";

const cx = scoped(styles);
type Editing = { address: ApiAddress | null } | null;

export default function AddressBook({ addresses, cities, labels, accountPhone }: {
  addresses: ApiAddress[];
  cities: ApiAddressOption[];
  labels: string[];
  accountPhone: string;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<Editing>(null);
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState<ApiAddress | null>(null);
  const [message, setMessage] = useState("");
  const { busy, error, setError, submit } = useSubmit();
  const done = (text: string) => { setMessage(text); router.refresh(); };

  return <>
    <div className={cx("addresses_grid")}>
      {addresses.map((address, index) => (
        <AddressCard key={address.id} address={address} number={index + 1} busy={busy}
          onEdit={() => setEditing({ address })}
          onDefault={() => void submit(async () => { await setDefaultAddress(address.id); done("تم تعيين العنوان الافتراضي."); })}
          onDelete={() => { setError(""); setRemoving(address); }} />
      ))}
      {!addresses.length && <div className={cx("addresses_empty")}><i className="fa-light fa-location-dot" aria-hidden="true" /><p>لا توجد عناوين محفوظة بعد.</p></div>}
      <button type="button" className={cx("address_add_card")} onClick={() => setEditing({ address: null })}>
        <span className={cx("address_add_icon")}><i className="fa-light fa-plus" aria-hidden="true" /></span>
        <strong>إضافة عنوان جديد</strong><span>أضف عنوانًا آخر لتسهيل طلباتك القادمة</span>
      </button>
    </div>
    <div aria-live="polite" className="mt-3">
      {error && !removing ? <p className="text-danger" role="alert">{error}</p> : message && <p className="text-success">{message}</p>}
    </div>

    <Dialog open={!!editing} onClose={() => setEditing(null)} locked={saving} labelledBy="addressFormTitle" className={cx("address_modal")}>
      {editing && <AddressForm address={editing.address} cities={cities} labels={labels} accountPhone={accountPhone} onBusy={setSaving}
        onCancel={() => setEditing(null)} onSaved={(text) => { setEditing(null); done(text); }} />}
    </Dialog>

    <Dialog open={!!removing} onClose={() => setRemoving(null)} locked={busy} labelledBy="deleteAddressTitle" describedBy="deleteAddressText" className={cx("delete_dialog")}>
      <div className={cx("delete_body")}>
        <h2 id="deleteAddressTitle" className="fsz-20 fw-700 color_primary">حذف العنوان</h2>
        <p id="deleteAddressText">هل تريد حذف عنوان «{removing?.label}»؟ لا يمكن التراجع عن الحذف.</p>
        {error && <p className="text-danger" role="alert">{error}</p>}
        <div className="d-flex gap-2 mt-4">
          <button type="button" className="butn primary_border_butn" disabled={busy} onClick={() => setRemoving(null)}>تراجع</button>
          <button type="button" className={cx("butn delete_confirm")} disabled={busy} onClick={() => void submit(async () => {
            await deleteAddress(removing!.id);
            setRemoving(null);
            done("تم حذف العنوان.");
          })}>{busy ? "جارٍ الحذف…" : "حذف العنوان"}</button>
        </div>
      </div>
    </Dialog>
  </>;
}

function AddressCard({ address, number, busy, onEdit, onDefault, onDelete }: {
  address: ApiAddress;
  number: number;
  busy: boolean;
  onEdit: () => void;
  onDefault: () => void;
  onDelete: () => void;
}) {
  const phone = (address.recipient_phone || "").replace(/\D/g, "").replace(/^966/, "0");
  const icon = /عمل|work/i.test(address.label) ? "fa-cube" : /أهل|عائلة|family/i.test(address.label) ? "fa-house-user" : "fa-house";
  return (
    <article data-motion="panel" className={cx("address_card", address.is_default && "address_card_default")}>
      <div className={cx("address_card_top")}>
        <div className={cx("address_card_identity")}>
          <span className={cx("address_card_icon")}><i className={`fa-light ${icon}`} aria-hidden="true" /></span>
          <div className={cx("address_card_title")}>
            <h2>{address.label}</h2>
            {address.is_default ? <span className={cx("address_default_badge")}><i className="fa-solid fa-check" aria-hidden="true" /> افتراضي</span>
              : <span className={cx("address_type_label")}>عنوان محفوظ</span>}
          </div>
        </div>
        <span className={cx("address_card_number")} aria-hidden="true">{String(number).padStart(2, "0")}</span>
      </div>
      <div className={cx("address_card_body")}>
        <p className={cx("address_city")}><i className="fa-light fa-location-dot" aria-hidden="true" /><span>{address.city.title}، {address.area.title}</span></p>
        <p className={cx("address_street")}>{address.address}</p>
        <div className={cx("address_recipient")}>
          <span className={cx("address_recipient_icon")}><i className="fa-light fa-phone" aria-hidden="true" /></span>
          <div><span className={cx("address_meta_label")}>جوال المستلم</span>{phone ? <a href={`tel:${phone}`} dir="ltr">{phone}</a> : <span>رقم الحساب</span>}</div>
        </div>
      </div>
      {(address.delivery_fee != null || address.delivery_eta_label) && <div className={cx("address_card_shipping")}>
        {address.delivery_fee != null && <div className={cx("address_shipping_item")}><span>رسوم التوصيل</span><strong>{Number(address.delivery_fee).toFixed(2)} ر.س</strong></div>}
        {address.delivery_fee != null && address.delivery_eta_label && <span className={cx("address_shipping_divider")} />}
        {address.delivery_eta_label && <div className={cx("address_shipping_item")}><span>المدة المتوقعة</span><strong>{address.delivery_eta_label}</strong></div>}
      </div>}
      <div className={cx("address_card_actions")}>
        <button type="button" className={cx("address_action_btn address_edit_btn")} aria-label={`تعديل عنوان ${address.label}`} onClick={onEdit}><i className="fa-light fa-pen-to-square" aria-hidden="true" /><span>تعديل</span></button>
        {!address.is_default && <button type="button" className={cx("address_action_btn address_default_btn")} disabled={busy} aria-label={`تعيين ${address.label} كعنوان افتراضي`} onClick={onDefault}><i className="fa-light fa-check-circle" aria-hidden="true" /><span>تعيين كافتراضي</span></button>}
        <button type="button" className={cx("address_action_btn address_delete_btn")} disabled={busy} aria-label={`حذف عنوان ${address.label}`} onClick={onDelete}><i className="fa-light fa-trash-can" aria-hidden="true" /><span>حذف</span></button>
      </div>
    </article>
  );
}
