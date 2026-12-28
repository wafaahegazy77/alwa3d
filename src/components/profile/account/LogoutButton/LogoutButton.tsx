"use client";

import { useId, useState } from "react";
import Dialog from "@/components/shared/ui/Dialog/Dialog";
import { useSubmit } from "@/hooks/useSubmit";
import { logout } from "@/lib/services/auth";
import { scoped } from "@/lib/utils/cx";
import styles from "./LogoutButton.module.scss";
import profile from "../../layout/styles/Profile.module.scss";

const cx = scoped(profile, styles);

export default function LogoutButton() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const { busy, error, submit } = useSubmit();
  return <>
    <button type="button" className={cx("profile_logout")} onClick={() => setOpen(true)}>
      <i className="fa-light fa-arrow-right-from-bracket" aria-hidden="true" /><span>تسجيل الخروج</span>
    </button>
    <Dialog open={open} onClose={() => setOpen(false)} locked={busy} labelledBy={titleId} className={cx("logout_modal")}>
      <div className={cx("logout_modal_body")}>
        <button type="button" className={cx("logout_modal_close")} aria-label="إغلاق" disabled={busy} onClick={() => setOpen(false)}><i className="fa-light fa-xmark" aria-hidden="true" /></button>
        <div className={cx("logout_modal_icon")}><i className="fa-light fa-arrow-right-from-bracket" aria-hidden="true" /></div>
        <h2 id={titleId}>هل تريد تسجيل الخروج؟</h2>
        <p>هل أنت متأكد من تسجيل الخروج من حسابك؟</p>
        {error && <p role="alert" className="text-danger">{error}</p>}
        <div className={cx("logout_modal_actions")}>
          <button type="button" className={cx("logout_modal_btn logout_modal_cancel")} disabled={busy} onClick={() => setOpen(false)}>إلغاء</button>
          <button type="button" className={cx("logout_modal_btn logout_modal_confirm")} disabled={busy}
            onClick={() => void submit(async () => { await logout(); window.location.assign("/"); }, "تعذر تسجيل الخروج. حاول مرة أخرى.")}>
            {busy ? "جارٍ الخروج…" : "تسجيل الخروج"}<i className="fa-light fa-arrow-left" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Dialog>
  </>;
}
