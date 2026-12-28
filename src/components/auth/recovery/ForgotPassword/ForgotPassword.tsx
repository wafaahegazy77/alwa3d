"use client";

import { Fragment, useRef, useState } from "react";
import { Field } from "@/components/shared/forms/Field/Field";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { PasswordField } from "@/components/shared/forms/PasswordField/PasswordField";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import OtpInput, { isCompleteOtp } from "@/components/shared/forms/OtpInput/OtpInput";
import ResendCode from "@/components/shared/forms/ResendCode/ResendCode";
import { useStepMotion } from "@/hooks/useStepMotion";
import { useSubmit } from "@/hooks/useSubmit";
import { forgotPassword } from "@/lib/services/auth";
import { scoped } from "@/lib/utils/cx";
import auth from "../../session/styles/Auth.module.scss";
import styles from "./ForgotPassword.module.scss";

const cx = scoped(auth, styles);
const steps = [
  { label: "البريد", title: "نسيت كلمة المرور؟", subtitle: "استعد الوصول إلى حسابك في 3 خطوات." },
  { label: "رمز التأكيد", title: "أدخل رمز التأكيد", subtitle: "للتحقق من ملكيتك للحساب." },
  { label: "كلمة المرور الجديدة", title: "كلمة مرور جديدة", subtitle: "اختر كلمة مرور جديدة لحسابك." },
];

export default function ForgotPassword() {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const { busy, error, setError, submit } = useSubmit();
  useStepMotion(root, step);
  const done = step === steps.length;
  const heading = steps[Math.min(step, steps.length - 1)];

  return (
    <div className={cx("auth_card forgot_card")} ref={root}>
      <div className={cx("auth_card_head")}>
        <div className={cx("auth_brand")}><i className="fa-light fa-lock" aria-hidden="true" /></div>
        <div className={cx("auth_head_text")} aria-live="polite">
          <h1 className={cx("auth_title fw-700 mb-0")}>{heading.title}</h1>
          <p className={cx("auth_subtitle")}>{heading.subtitle}</p>
        </div>
      </div>
      <div className={cx("forgot_steps")} role="group" aria-label="خطوات استعادة كلمة المرور">
        {steps.map(({ label }, index) => (
          <Fragment key={label}>
            {index > 0 && <span className={cx("forgot_step_line")} aria-hidden="true" />}
            <div className={cx("forgot_step", index === step && "active", index < step && "completed")} aria-current={index === step ? "step" : undefined}>
              <span className={cx("forgot_step_number")}>{index < step ? <i className="fa-light fa-check" aria-hidden="true" /> : index + 1}</span>
              <span className={cx("forgot_step_label")}>{label}</span>
            </div>
          </Fragment>
        ))}
      </div>

      <div className={cx("forgot_content")}>
        {step === 0 && (
          <form className={cx("forgot_form active")} method="post" onSubmit={(event) => {
            event.preventDefault();
            void submit(async () => {
              const address = email.trim();
              await forgotPassword.send(address);
              setEmail(address);
              setCode("");
              setStep(1);
            }, "تعذر إرسال رمز الاستعادة.");
          }}>
            <div data-step-row="">
              <Field label="البريد الإلكتروني المسجل" type="email" name="email" value={email} onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com" autoComplete="email" icon="fa-envelope" hint="سنرسل إليك رمزًا مكوّنًا من 4 أرقام." dir="auto" required />
            </div>
            <FormMessage error={error} />
            <div data-step-row=""><SubmitButton busy={busy} busyText="جارٍ الإرسال…">إرسال الرمز</SubmitButton></div>
            <div className={cx("auth_form_footer")}><span>تذكّرت كلمة المرور؟</span> <a href="/auth">العودة لتسجيل الدخول</a></div>
          </form>
        )}

        {step === 1 && (
          <form className={cx("forgot_form active")} method="post" noValidate onSubmit={(event) => {
            event.preventDefault();
            if (!isCompleteOtp(code)) { setError("أدخل رمز التأكيد المكوّن من 4 أرقام."); return; }
            void submit(async () => {
              await forgotPassword.verify(email, code);
              setStep(2);
            }, "تعذر التحقق من الرمز.");
          }}>
            <p className={cx("forgot_message")} data-step-row="">أرسلنا رمزًا مكوّنًا من 4 أرقام إلى <strong dir="ltr">{email}</strong></p>
            <button type="button" className={cx("auth_edit_email")} disabled={busy} onClick={() => { setError(""); setStep(0); }}>تعديل البريد</button>
            <div data-step-row="">
              <OtpInput className={cx("auth_otp_inputs")} invalidClass={cx("is_invalid")} value={code} invalid={!!error} disabled={busy}
                onChange={(value) => { setCode(value); setError(""); }} />
            </div>
            <FormMessage error={error} />
            <div data-step-row=""><SubmitButton busy={busy} busyText="جارٍ التحقق…">تأكيد الرمز</SubmitButton></div>
            <ResendCode className={cx("auth_resend")} disabled={busy} onError={setError}
              onResend={async () => { await forgotPassword.send(email); setCode(""); }} />
            <p className={cx("forgot_hint")}>الرمز صالح لمدة 10 دقائق. إذا لم يصلك، تحقّق من مجلد Spam.</p>
          </form>
        )}

        {step === 2 && (
          <form className={cx("forgot_form active")} method="post" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const password = String(data.get("password"));
            const confirmation = String(data.get("password_confirmation"));
            void submit(async () => {
              if (password !== confirmation) throw new Error("كلمتا المرور غير متطابقتين.");
              await forgotPassword.reset(email, password, confirmation);
              setStep(3);
            }, "تعذر تغيير كلمة المرور.");
          }}>
            <div data-step-row=""><PasswordField label="كلمة المرور الجديدة" name="password" placeholder="أدخل كلمة المرور الجديدة" autoComplete="new-password" minLength={6} hint="6 أحرف أو أرقام على الأقل." required /></div>
            <div data-step-row=""><PasswordField label="تأكيد كلمة المرور" name="password_confirmation" placeholder="أعد كتابة كلمة المرور" autoComplete="new-password" minLength={6} required /></div>
            <FormMessage error={error} />
            <div data-step-row=""><SubmitButton busy={busy} busyText="جارٍ الحفظ…">حفظ كلمة المرور</SubmitButton></div>
          </form>
        )}

        {done && (
          <div className={cx("forgot_success")} role="status">
            <span className={cx("forgot_success_icon")} data-step-row=""><i className="fa-light fa-check" aria-hidden="true" /></span>
            <h2 className={cx("auth_title color_primary fw-700")} data-step-row="">تم تغيير كلمة المرور</h2>
            <p data-step-row="">يمكنك الآن تسجيل الدخول باستخدام كلمة المرور الجديدة.</p>
            <a href="/auth" className="butn primary_butn mx-auto" data-step-row="">العودة لتسجيل الدخول</a>
          </div>
        )}
      </div>
    </div>
  );
}
