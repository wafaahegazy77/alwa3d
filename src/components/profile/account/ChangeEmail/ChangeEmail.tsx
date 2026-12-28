"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/shared/forms/Field/Field";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import OtpInput, { isCompleteOtp } from "@/components/shared/forms/OtpInput/OtpInput";
import ResendCode from "@/components/shared/forms/ResendCode/ResendCode";
import Dialog from "@/components/shared/ui/Dialog/Dialog";
import { useStepMotion } from "@/hooks/useStepMotion";
import { useSubmit } from "@/hooks/useSubmit";
import { changeEmail } from "@/lib/services/profile";
import { scoped } from "@/lib/utils/cx";
import styles from "./ChangeEmail.module.scss";
import profile from "../PersonalInfoForm/PersonalInfoForm.module.scss";

const cx = scoped(profile, styles);

export default function ChangeEmail({ currentEmail }: { currentEmail: string }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const { busy, error, setError, submit } = useSubmit();
  useStepMotion(root, step);

  const start = () => {
    setStep(0);
    setEmail("");
    setCode("");
    setError("");
    setOpen(true);
  };
  const close = () => setOpen(false);

  return <>
    <button type="button" className={cx("profile_outline_btn")} onClick={start}>تغيير البريد</button>
    <Dialog open={open} onClose={close} locked={busy} labelledBy="changeEmailTitle" className={cx("profile_email_dialog")}>
      <div ref={root}>
        <button type="button" className={cx("profile_email_close")} aria-label="إغلاق" disabled={busy} onClick={close}><i className="fa-light fa-xmark" aria-hidden="true" /></button>

        {step === 0 && (
          <form className={cx("profile_email_step")} method="post" onSubmit={(event) => {
            event.preventDefault();
            void submit(async () => {
              const next = email.trim();
              if (next.toLowerCase() === currentEmail.trim().toLowerCase()) throw new Error("أدخل بريدًا إلكترونيًا مختلفًا عن البريد الحالي.");
              await changeEmail.send(next);
              setEmail(next);
              setCode("");
              setStep(1);
            });
          }}>
            <div className={cx("profile_email_heading")} data-step-row="">
              <h2 id="changeEmailTitle">تغيير البريد الإلكتروني</h2>
              <p>سنرسل رمز تأكيد مكوّنًا من 4 أرقام إلى البريد الجديد.</p>
            </div>
            <div data-step-row="">
              <Field label="البريد الإلكتروني الجديد" type="email" name="email" placeholder="name@example.com" autoComplete="email" dir="auto" autoFocus required
                value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <FormMessage error={error} />
            <div className={cx("profile_email_actions")}>
              <button type="button" className={cx("profile_email_cancel")} disabled={busy} onClick={close}>إلغاء</button>
              <SubmitButton busy={busy} busyText="جارٍ الإرسال…">إرسال الرمز</SubmitButton>
            </div>
          </form>
        )}

        {step === 1 && (
          <form className={cx("profile_email_step")} method="post" noValidate onSubmit={(event) => {
            event.preventDefault();
            if (!isCompleteOtp(code)) { setError("أدخل رمز التأكيد المكوّن من 4 أرقام."); return; }
            void submit(async () => {
              await changeEmail.verify(email, code);
              setStep(2);
              router.refresh();
            });
          }}>
            <div className={cx("profile_email_heading")} data-step-row="">
              <h2 id="changeEmailTitle">أدخل رمز التأكيد</h2>
              <p>أرسلنا رمزًا مكوّنًا من 4 أرقام إلى <strong dir="ltr">{email}</strong>{" "}
                <button type="button" className={cx("profile_email_edit")} disabled={busy} onClick={() => { setError(""); setStep(0); }}>تعديل</button>
              </p>
            </div>
            <div data-step-row="">
              <OtpInput className={cx("profile_email_otp")} invalidClass={cx("is_invalid")} value={code} invalid={!!error} disabled={busy}
                onChange={(value) => { setCode(value); setError(""); }} />
            </div>
            <FormMessage error={error} />
            <SubmitButton busy={busy} busyText="جارٍ التأكيد…" className={cx("profile_email_confirm")}>تأكيد وتغيير البريد</SubmitButton>
            <ResendCode className={cx("profile_email_resend")} disabled={busy} onError={setError}
              onResend={async () => { await changeEmail.send(email); setCode(""); }} />
          </form>
        )}

        {step === 2 && (
          <div className={cx("profile_email_success")} role="status">
            <span className={cx("profile_email_success_icon")} data-step-row=""><i className="fa-light fa-check" aria-hidden="true" /></span>
            <h2 id="changeEmailTitle" data-step-row="">تم بنجاح تغيير البريد الإلكتروني</h2>
            <p data-step-row="">تم تحديث البريد الإلكتروني في بيانات حسابك.</p>
            <button type="button" className="butn primary_butn mx-auto" autoFocus onClick={close}>تم</button>
          </div>
        )}
      </div>
    </Dialog>
  </>;
}
