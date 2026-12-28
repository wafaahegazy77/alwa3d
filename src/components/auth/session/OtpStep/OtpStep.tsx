"use client";

import { useState } from "react";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import OtpInput, { isCompleteOtp } from "@/components/shared/forms/OtpInput/OtpInput";
import ResendCode from "@/components/shared/forms/ResendCode/ResendCode";
import { useSubmit } from "@/hooks/useSubmit";
import { scoped } from "@/lib/utils/cx";
import styles from "../styles/Auth.module.scss";

const cx = scoped(styles);

/** Second step of registration: confirm the code sent by email. */
export default function OtpStep({ email, onVerify, onResend, onEdit }: {
  email: string;
  onVerify: (code: string) => Promise<void>;
  onResend: () => Promise<unknown>;
  onEdit: () => void;
}) {
  const [code, setCode] = useState("");
  const { busy, error, setError, submit } = useSubmit();
  return (
    <div className={cx("auth_verify_panel")}>
      <ol className={cx("auth_steps")} aria-label="خطوات إنشاء الحساب">
        <li className={cx("auth_step completed")}><span className={cx("auth_step_number")}><i className="fa-light fa-check" aria-hidden="true" /></span><span>بياناتك</span></li>
        <li className={cx("auth_step_line")} aria-hidden="true" />
        <li className={cx("auth_step active")} aria-current="step"><span className={cx("auth_step_number")}>2</span><span>تأكيد البريد</span></li>
      </ol>
      <div className={cx("auth_verify_intro mt-4")} data-step-row="">
        <h2 className={cx("auth_title color_primary fw-700 text-center w-100")}>أدخل رمز التأكيد</h2>
      </div>
      <div className={cx("auth_verify_body pt-0 mt-0")}>
        <p className={cx("auth_verify_message")} data-step-row="">
          أرسلنا رمزًا مكوّنًا من 4 أرقام إلى <strong className="color_secondary" dir="ltr">{email}</strong>
        </p>
        <button type="button" className={cx("auth_edit_email")} disabled={busy} onClick={onEdit}>تعديل البريد</button>
        <form className={cx("auth_otp_form")} method="post" noValidate data-step-row="" onSubmit={(event) => {
          event.preventDefault();
          if (!isCompleteOtp(code)) { setError("أدخل رمز التأكيد المكوّن من 4 أرقام."); return; }
          void submit(() => onVerify(code), "تعذر تأكيد رمز التحقق.");
        }}>
          <OtpInput className={cx("auth_otp_inputs")} invalidClass={cx("is_invalid")} value={code} invalid={!!error} disabled={busy}
            onChange={(value) => { setCode(value); setError(""); }} />
          <FormMessage error={error} />
          <SubmitButton busy={busy} busyText="جارٍ التأكيد…">تأكيد وإنشاء الحساب</SubmitButton>
        </form>
        <ResendCode className={cx("auth_resend")} disabled={busy} onError={setError} onResend={async () => { await onResend(); setCode(""); }} />
        <p className={cx("auth_verify_hint")}>إذا لم يصلك الرمز، تحقّق من مجلد الرسائل غير المرغوب فيها (Spam).</p>
      </div>
    </div>
  );
}
