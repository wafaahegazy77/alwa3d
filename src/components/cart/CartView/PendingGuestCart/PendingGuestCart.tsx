"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { mergeGuestCart, readGuestCart } from "@/lib/services/guest-cart";
import { errorText } from "@/lib/services/request";

const NOTICE_KEY = "alwaad_cart_merge_notice";

/** Finishes moving a guest cart into the account when that failed during login. */
export default function PendingGuestCart() {
  const started = useRef(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const merge = useCallback(async () => {
    setBusy(true);
    setError("");
    try { if (await mergeGuestCart()) window.location.reload(); }
    catch (reason) {
      // The merge went through but skipped something: reload to show the new cart and the notice.
      if (!readGuestCart()) window.location.reload();
      else setError(errorText(reason, "تعذر دمج السلة."));
    } finally { setBusy(false); }
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const saved = sessionStorage.getItem(NOTICE_KEY);
    if (saved) { setNotice(saved); sessionStorage.removeItem(NOTICE_KEY); }
    if (readGuestCart()) void merge();
  }, [merge]);

  if (error) return <p role="alert" className="text-danger">{error} <button type="button" className="text-decoration-underline" disabled={busy} onClick={() => void merge()}>إعادة الدمج</button></p>;
  if (busy) return <p role="status">جارٍ دمج السلة…</p>;
  return notice ? <p role="status">{notice}</p> : null;
}
