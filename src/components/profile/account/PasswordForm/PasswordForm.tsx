"use client";
import { useRef, useState } from "react";
import { PasswordField } from "@/components/shared/forms/PasswordField/PasswordField";
import { changePassword } from "@/lib/services/profile";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import { useSubmit } from "@/hooks/useSubmit";
import { scoped } from "@/lib/utils/cx";
import styles from "./PasswordForm.module.scss";
const cx = scoped(styles);

export function PasswordForm() {
  const form = useRef<HTMLFormElement>(null);
  const { busy, error, submit } = useSubmit();
  const [success, setSuccess] = useState("");
  const [round, setRound] = useState(0);
  return (
    <section data-motion="form" className={cx("profile_panel")} aria-labelledby="changePasswordTitle">
      <div data-motion-part="header" className={cx("profile_panel_head")}>
        <h2 id="changePasswordTitle">تغيير كلمة المرور</h2>
        <p>أدخل كلمة المرور الحالية ثم اختر كلمة مرور جديدة.</p>
      </div>
      <form ref={form} className={cx("profile_form")} method="post" key={round} onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const next = String(data.get("password"));
        const confirmation = String(data.get("password_confirmation"));
        setSuccess("");
        void submit(async () => {
          if (next !== confirmation) throw new Error("كلمتا المرور الجديدتان غير متطابقتين.");
          const reply = await changePassword(String(data.get("old_password")), next, confirmation);
          setSuccess(reply.message || "تم تغيير كلمة المرور بنجاح.");
          setRound((value) => value + 1); // Clears the fields and hides any shown password.
        });
      }}>
        <PasswordField label="كلمة المرور الحالية" name="old_password" placeholder="أدخل كلمة المرور الحالية" autoComplete="current-password" required />
        <div className="row g-3">
          <div className="col-md-6"><PasswordField label="كلمة المرور الجديدة" name="password" placeholder="6 أحرف أو أرقام على الأقل" autoComplete="new-password" minLength={6} required /></div>
          <div className="col-md-6"><PasswordField label="تأكيد كلمة المرور الجديدة" name="password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={6} required /></div>
        </div>
        <FormMessage error={error} success={success} />
        <SubmitButton busy={busy} busyText="جارٍ التحديث…" className={cx("profile_save_btn")}>تحديث كلمة المرور</SubmitButton>
      </form>
    </section>
  );
}
