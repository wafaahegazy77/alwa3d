"use client";

import { useId, useRef, useState } from "react";

export default function LogoutButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const locked = useRef(false);
  const titleId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      window.location.assign("/");
    } catch {
      setError("تعذر تسجيل الخروج. حاول مرة أخرى.");
      locked.current = false;
      setBusy(false);
    }
  }

  return <>
    <button type="button" className="profile_logout" onClick={() => { setError(""); dialog.current?.showModal(); }}>
      <i className="fa-light fa-arrow-right-from-bracket" aria-hidden="true"/><span>تسجيل الخروج</span>
    </button>
    <dialog ref={dialog} className="logout_modal logout_confirm_dialog" aria-labelledby={titleId} onCancel={event => { if (locked.current) event.preventDefault(); }}>
      <div className="logout_modal_body">
        <button type="button" className="logout_modal_close" aria-label="إغلاق" disabled={busy} onClick={() => dialog.current?.close()}><i className="fa-light fa-xmark"/></button>
        <div className="logout_modal_icon"><i className="fa-light fa-arrow-right-from-bracket"/></div>
        <h2 id={titleId}>هل تريد تسجيل الخروج؟</h2><p>هل أنت متأكد من تسجيل الخروج من حسابك؟</p>
        {error && <p role="alert" className="is_error">{error}</p>}
        <div className="logout_modal_actions">
          <button type="button" className="logout_modal_btn logout_modal_cancel" disabled={busy} onClick={() => dialog.current?.close()}>إلغاء</button>
          <button type="button" className="logout_modal_btn logout_modal_confirm" disabled={busy} onClick={() => void logout()}>{busy ? "جارٍ الخروج…" : "تسجيل الخروج"}<i className="fa-light fa-arrow-left"/></button>
        </div>
      </div>
    </dialog>
  </>;
}
