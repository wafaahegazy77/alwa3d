"use client";

import { useRef, useState } from "react";

const reasons = [
  ["changed_mind", "غيّرت رأيي"], ["ordered_by_mistake", "تم الطلب بالخطأ"],
  ["change_order", "أرغب في تعديل المنتجات أو العنوان"], ["delivery_time", "مدة التوصيل لا تناسبني"], ["other", "سبب آخر"],
];

export default function CancelOrder({ orderId, number }: { orderId: number; number: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const attempt = useRef<{ fingerprint: string; key: string } | null>(null);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!reason || (reason === "other" && !note.trim()) || busy) return;
    const payload = { reason, ...(reason === "other" ? { other_reason: note.trim() } : {}) };
    const fingerprint = JSON.stringify(payload);
    if (attempt.current?.fingerprint !== fingerprint) attempt.current = { fingerprint, key: crypto.randomUUID() };
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/profile/orders/${orderId}/cancel`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, idempotency_key: attempt.current.key }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        const fields = result?.errors && typeof result.errors === "object" ? Object.values(result.errors).flat().filter(value => typeof value === "string").join(" ") : "";
        throw new Error(fields || result?.message || "تعذر إلغاء الطلب.");
      }
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إلغاء الطلب.");
      setBusy(false);
    }
  }

  return <>
    <button type="button" className="butn text-danger border-danger fw-500 py-2" onClick={() => { setError(""); dialog.current?.showModal(); }}>إلغاء الطلب</button>
    <dialog ref={dialog} className="cancel_order_modal" style={{ border: 0, padding: 0, background: "transparent", width: "min(558px, calc(100% - 24px))", maxHeight: "90vh" }} onCancel={event => { if (busy) event.preventDefault(); }}>
      <div className="modal-dialog" style={{ width: "100%", margin: 0 }}><div className="modal-content"><div className="modal-body">
        <button type="button" className="cancel_order_close" aria-label="إغلاق" disabled={busy} onClick={() => dialog.current?.close()}><i className="fa-light fa-xmark"></i></button>
        <div className="cancel_order_icon"><i className="fa-light fa-ban"></i></div><h2>إلغاء الطلب <span>{number}</span></h2>
        <p className="cancel_order_desc">تأكيد الإلغاء لا يمكن التراجع عنه.</p>
        <form onSubmit={submit}><fieldset className="cancel_order_reasons"><legend>سبب الإلغاء</legend>{reasons.map(([value, label]) => <label className="cancel_reason_option" key={value}>
          <input type="radio" name="reason" value={value} required checked={reason === value} onChange={() => setReason(value)} /><span>{label}</span>
        </label>)}</fieldset>
          {reason === "other" && <textarea className="form-control cancel_order_note" aria-label="تفاصيل سبب الإلغاء" required value={note} onChange={event => setNote(event.target.value)} placeholder="اكتب سبب الإلغاء" />}
          {error && <p role="alert" className="is_error">{error}</p>}
          <div className="cancel_order_actions"><button type="button" className="btn cancel_order_back" disabled={busy} onClick={() => dialog.current?.close()}>تراجع</button><button type="submit" className="btn cancel_order_confirm" disabled={busy}>{busy ? "جارٍ الإلغاء…" : "تأكيد الإلغاء"}</button></div>
        </form>
      </div></div></div>
    </dialog>
  </>;
}
