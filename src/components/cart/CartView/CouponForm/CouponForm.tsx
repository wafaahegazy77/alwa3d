"use client";

import { useEffect, useState } from "react";
import { scoped } from "@/lib/utils/cx";
import styles from "../Cart.module.scss";

const cx = scoped(styles);

export default function CouponForm({ applied, busy, note, onApply }: {
  applied: string;
  busy: boolean;
  note: { text: string; failed: boolean } | null;
  onApply: (code: string) => Promise<void>;
}) {
  const [code, setCode] = useState(applied);
  useEffect(() => { setCode((current) => applied || current); }, [applied]);
  return (
    <form className={cx("checkout_coupon")} method="post" onSubmit={(event) => { event.preventDefault(); if (!busy) void onApply(code); }}>
      <label htmlFor="couponCode">كود الخصم</label>
      <div className={cx("checkout_coupon_controls")}>
        <input type="text" id="couponCode" className="form-control" placeholder="كود الخصم" autoComplete="off" value={code} onChange={(event) => setCode(event.target.value)} />
        <button type="submit" className={cx("checkout_coupon_apply")} disabled={busy || (!code.trim() && !applied)}>{applied && !code.trim() ? "إزالة" : "تطبيق"}</button>
      </div>
      <div aria-live="polite">{note && <p className={`mt-2 fsz-13 ${note.failed ? "text-danger" : "text-success"}`}>{note.text}</p>}</div>
    </form>
  );
}
