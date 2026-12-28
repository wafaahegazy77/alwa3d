"use client";
import type { ComponentProps } from "react";
import { scoped } from "@/lib/utils/cx";
import { usePublicForm } from "@/components/shared/forms/hooks/usePublicForm";
import FormFeedback from "@/components/shared/forms/FormFeedback/FormFeedback";
import styles from "../styles/Contact.module.scss";
const cx = scoped(styles);

function ContactField({ label, icon, id, ...input }: ComponentProps<"input"> & { label: string; icon: string; id: string }) {
  return (
    <div className="col-md-6">
      <label htmlFor={id}>{label}</label>
      <div className={cx("contact_field")}><i className={`fa-light ${icon}`} aria-hidden="true" /><input id={id} placeholder={label} required {...input} /></div>
    </div>
  );
}

export function ContactForm() {
  const { busy, error, success, onSubmit } = usePublicForm("/api/contact", "تم إرسال رسالتك بنجاح.", "تعذر إرسال الرسالة. حاول مرة أخرى.");
  return (
    <form className={cx("contact_form")} method="post" onSubmit={onSubmit} aria-busy={busy}>
      <div className="row g-3">
        <ContactField id="contact-name" name="name" label="الاسم الكامل" icon="fa-user" autoComplete="name" maxLength={255} />
        <ContactField id="contact-email" name="email" type="email" label="البريد الإلكتروني" icon="fa-envelope" autoComplete="email" maxLength={254} />
        <ContactField id="contact-phone" name="phone" type="tel" label="رقم الهاتف" icon="fa-phone" autoComplete="tel" />
        <ContactField id="contact-subject" name="subject" label="موضوع الرسالة" icon="fa-pen-to-square" maxLength={255} />
        <div className="col-12">
          <label htmlFor="contact-message">نص الرسالة</label>
          <div className={cx("contact_field contact_message_field")}><i className="fa-light fa-message" aria-hidden="true" /><textarea id="contact-message" name="message" rows={5} maxLength={10000} placeholder="اكتب رسالتك هنا..." required /></div>
        </div>
        <div className="col-12">
          <button type="submit" className={cx("contact_submit")} disabled={busy}><span>{busy ? "جارٍ الإرسال…" : "إرسال الرسالة"}</span><i className="fa-light fa-arrow-left" aria-hidden="true" /></button>
        </div>
      </div>
      <FormFeedback error={error} success={success} className={cx("public_form_message")} errorClass={cx("is_error")} />
    </form>
  );
}

