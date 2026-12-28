"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/shared/forms/Field/Field";
import type { ApiUserProfile } from "@/lib/api/types";
import { updateProfile } from "@/lib/services/profile";
import { toApiPhone } from "@/lib/utils/phone.mjs";
import ChangeEmail from "../ChangeEmail/ChangeEmail";
import { FormMessage } from "@/components/shared/forms/FormMessage/FormMessage";
import { SubmitButton } from "@/components/shared/forms/SubmitButton/SubmitButton";
import { useSubmit } from "@/hooks/useSubmit";
import { scoped } from "@/lib/utils/cx";
import styles from "./PersonalInfoForm.module.scss";
const cx = scoped(styles);

export function PersonalInfoForm({ profile }: { profile: ApiUserProfile }) {
  const router = useRouter();
  const { busy, error, submit } = useSubmit();
  const [success, setSuccess] = useState("");
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone_local || profile.phone.replace(/^966/, ""));
  return (
    <section data-motion="form" className={cx("profile_panel")} aria-labelledby="personalInfoTitle">
      <div data-motion-part="header" className={cx("profile_panel_head")}>
        <h2 id="personalInfoTitle">البيانات الشخصية</h2>
        <p>هذه البيانات تُستخدم للتواصل معك بخصوص طلباتك.</p>
      </div>
      <form className={cx("profile_form")} method="post" onSubmit={(event) => {
        event.preventDefault();
        setSuccess("");
        void submit(async () => {
          const reply = await updateProfile(name.trim(), toApiPhone(phone));
          setName(reply.data.name);
          setPhone(reply.data.phone_local || reply.data.phone.replace(/^966/, ""));
          setSuccess(reply.message || "تم تحديث بياناتك بنجاح.");
          router.refresh(); // The sidebar shows the same name.
        });
      }}>
        <div className="row g-3">
          <div className="col-md-6"><Field label="الاسم الكامل" type="text" name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} /></div>
          <div className="col-md-6">
            <div className={cx("profile_phone")}>
              <Field label="رقم الجوال" type="tel" name="phone" autoComplete="tel" inputMode="tel" required value={phone} onChange={(event) => setPhone(event.target.value)}>
                <span className={cx("profile_phone_code")} dir="ltr" aria-hidden="true">+966</span>
              </Field>
            </div>
          </div>
          <div className="col-12">
            <Field label="البريد الإلكتروني" type="email" value={profile.email} readOnly disabled hint="لتغيير البريد سنرسل رمز تأكيد مكوّنًا من 4 أرقام إلى البريد الجديد."
              actionRowClass={cx("profile_email_row")} action={<ChangeEmail currentEmail={profile.email} />} />
          </div>
        </div>
        <FormMessage error={error} success={success} />
        <SubmitButton busy={busy} busyText="جارٍ الحفظ…" className={cx("profile_save_btn")}>حفظ التعديلات</SubmitButton>
      </form>
    </section>
  );
}
