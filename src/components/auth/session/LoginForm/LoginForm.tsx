"use client";

import { Field } from "@/components/shared/forms/Field/Field";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { PasswordField } from "@/components/shared/forms/PasswordField/PasswordField";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import { useSubmit } from "@/hooks/useSubmit";
import { continueAfterAuth, login } from "@/lib/services/auth";
import { scoped } from "@/lib/utils/cx";
import styles from "../styles/Auth.module.scss";

const cx = scoped(styles);

export default function LoginForm({ onRegister }: { onRegister: () => void }) {
  const { busy, error, submit } = useSubmit();
  return (
    // method="post" keeps credentials out of the address even if the script has not loaded.
    <form className={cx("auth_form")} method="post" action="/api/auth/login" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      void submit(async () => {
        await login({
          email: String(data.get("email")).trim(),
          password: String(data.get("password")),
          remember: data.has("remember"),
        });
        await continueAfterAuth();
      }, "تعذر تسجيل الدخول.");
    }}>
      <div data-step-row=""><Field label="البريد الإلكتروني" type="email" name="email" placeholder="name@example.com" autoComplete="email" icon="fa-envelope" dir="auto" required /></div>
      <div data-step-row=""><PasswordField label="كلمة المرور" name="password" placeholder="أدخل كلمة المرور" autoComplete="current-password" required /></div>
      <div className={cx("auth_form_options")} data-step-row="">
        <label className={cx("auth_remember")}>
          <input type="checkbox" name="remember" />
          <span className={cx("auth_checkmark")} />
          <span>تذكّرني</span>
        </label>
        <a href="/forget-password" className={cx("auth_forgot")}>نسيت كلمة المرور؟</a>
      </div>
      <FormMessage error={error} />
      <div data-step-row=""><SubmitButton busy={busy} busyText="جارٍ الدخول…">دخول</SubmitButton></div>
      <div className={cx("auth_form_footer")}>
        <span>ليس لديك حساب؟</span>
        <button type="button" onClick={onRegister}>أنشئ حسابًا جديدًا</button>
      </div>
    </form>
  );
}
