"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Dialog from "@/components/shared/ui/Dialog/Dialog";
import { useSubmit } from "@/hooks/useSubmit";
import { requestJson } from "@/lib/services/request";
import { scoped } from "@/lib/utils/cx";
import { cancelReasons } from "@/lib/utils/order-status.mjs";
import styles from "./CancelOrder.module.scss";

const cx = scoped(styles);

export default function CancelOrder({ orderId, number }: { orderId: number; number: string }) {
  const router = useRouter();
  // Retrying the same cancellation reuses its key, so the server treats it as one request.
  const attempt = useRef<{ fingerprint: string; key: string } | null>(null);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const { busy, error, setError, submit } = useSubmit();

  const cancel = () => submit(async () => {
    const payload = { reason, ...(reason === "other" ? { other_reason: note.trim() } : {}) };
    const fingerprint = JSON.stringify(payload);
    if (attempt.current?.fingerprint !== fingerprint) attempt.current = { fingerprint, key: crypto.randomUUID() };
    await requestJson(`/api/profile/orders/${orderId}/cancel`, {
      method: "POST", body: { ...payload, idempotency_key: attempt.current.key }, fallback: "تعذر إلغاء الطلب.",
    });
    setOpen(false);
    router.refresh();
  });

  return <>
    <button type="button" className={`butn fw-500 py-2 ${styles.trigger}`} onClick={() => { setError(""); setOpen(true); }}>إلغاء الطلب</button>
    <Dialog open={open} onClose={() => setOpen(false)} locked={busy} labelledBy="cancelOrderTitle" describedBy="cancelOrderText" className={cx("cancel_order_modal")}>
      <div className={cx("modal-body")}>
        <button type="button" className={cx("cancel_order_close")} aria-label="إغلاق" disabled={busy} onClick={() => setOpen(false)}><i className="fa-light fa-xmark" aria-hidden="true" /></button>
        <div className={cx("cancel_order_icon")}><i className="fa-light fa-ban" aria-hidden="true" /></div>
        <h2 id="cancelOrderTitle">إلغاء الطلب <span>{number}</span></h2>
        <p id="cancelOrderText" className={cx("cancel_order_desc")}>تأكيد الإلغاء لا يمكن التراجع عنه.</p>
        <form method="post" onSubmit={(event) => { event.preventDefault(); void cancel(); }}>
          <fieldset className={cx("cancel_order_reasons")} disabled={busy}>
            <legend>سبب الإلغاء</legend>
            {cancelReasons.map(({ value, label }) => (
              <label className={cx("cancel_reason_option")} key={value}>
                <input type="radio" name="reason" value={value} required checked={reason === value} onChange={() => setReason(value)} /><span>{label}</span>
              </label>
            ))}
          </fieldset>
          {reason === "other" && <textarea className={cx("form-control cancel_order_note")} aria-label="تفاصيل سبب الإلغاء" required disabled={busy} value={note} onChange={(event) => setNote(event.target.value)} placeholder="اكتب سبب الإلغاء" />}
          {error && <p role="alert" className="text-danger">{error}</p>}
          <div className={cx("cancel_order_actions")}>
            <button type="button" className={cx("btn cancel_order_back")} disabled={busy} onClick={() => setOpen(false)}>تراجع</button>
            <button type="submit" className={cx("btn cancel_order_confirm")} disabled={busy}>{busy ? "جارٍ الإلغاء…" : "تأكيد الإلغاء"}</button>
          </div>
        </form>
      </div>
    </Dialog>
  </>;
}
