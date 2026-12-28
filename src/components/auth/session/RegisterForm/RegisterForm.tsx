"use client";

import { Field } from "@/components/shared/forms/Field/Field";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { PasswordField } from "@/components/shared/forms/PasswordField/PasswordField";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import { useSubmit } from "@/hooks/useSubmit";
import type { RegisterValues } from "@/lib/services/auth";
import { scoped } from "@/lib/utils/cx";
import styles from "../styles/Auth.module.scss";

const cx = scoped(styles);

export default function RegisterForm({ onSubmit, onLogin }: { onSubmit: (values: RegisterValues) => Promise<void>; onLogin: () => void }) {
  const { busy, error, submit } = useSubmit();
  return (
    <form className={cx("auth_form")} method="post" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const text = (name: string) => String(data.get(name) ?? "");
      void submit(async () => {
        if (text("password") !== text("password_confirmation")) throw new Error("كلمتا المرور غير متطابقتين.");
        await onSubmit({
          name: text("name").trim(), email: text("email").trim(), phone: text("phone").trim(),
          password: text("password"), password_confirmation: text("password_confirmation"),
        });
      }, "تعذر إرسال رمز التحقق.");
    }}>
      <div data-step-row=""><Field label="الاسم بالكامل" type="text" name="name" placeholder="اكتب اسمك بالكامل" autoComplete="name" icon="fa-user" required /></div>
      <div data-step-row=""><Field label="البريد الإلكتروني" type="email" name="email" placeholder="name@example.com" autoComplete="email" icon="fa-envelope" dir="auto" required /></div>
      <div data-step-row=""><Field label="رقم الجوال" type="tel" name="phone" placeholder="05XXXXXXXX" autoComplete="tel" inputMode="tel" icon="fa-phone" required /></div>
      <div className="row g-3" data-step-row="">
        <div className="col-lg-6"><PasswordField label="كلمة المرور" name="password" placeholder="أنشئ كلمة مرور" autoComplete="new-password" minLength={8} hint="8 أحرف أو أرقام على الأقل." required /></div>
        <div className="col-lg-6"><PasswordField label="تأكيد كلمة المرور" name="password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={8} required /></div>
      </div>
      <div className={cx("auth_form_options my-3")} data-step-row="">
        <label className={cx("auth_remember")}>
          <input type="checkbox" name="terms" required />
          <span className={cx("auth_checkmark")} />
          <span>أوافق على <a href="/terms" target="_blank" rel="noreferrer">الشروط والأحكام</a> و<a href="/policy" target="_blank" rel="noreferrer">سياسة الخصوصية</a></span>
        </label>
      </div>
      <FormMessage error={error} />
      <div data-step-row=""><SubmitButton busy={busy} busyText="جارٍ إرسال الرمز…">متابعة</SubmitButton></div>
      <div className={cx("auth_form_footer")}>
        <span>لديك حساب بالفعل؟</span>
        <button type="button" onClick={onLogin}>سجّل دخولك</button>
      </div>
    </form>
  );
}
