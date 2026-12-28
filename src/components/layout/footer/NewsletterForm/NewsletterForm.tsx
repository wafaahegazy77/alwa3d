"use client";
import { scoped } from "@/lib/utils/cx";
import { usePublicForm } from "@/components/shared/forms/hooks/usePublicForm";
import FormFeedback from "@/components/shared/forms/FormFeedback/FormFeedback";
import footer from "../SiteFooter/SiteFooter.module.scss";
const footerCx = scoped(footer);

export function NewsletterForm() {
  const { busy, error, success, onSubmit } = usePublicForm("/api/newsletter/subscribe", "تم الاشتراك في النشرة البريدية.", "تعذر الاشتراك في النشرة. حاول مرة أخرى.");
  return (
    <div className={footerCx("footer_newsletter")}>
      <h6 className={footerCx("footer_title")}>النشرة البريدية</h6>
      <form method="post" onSubmit={onSubmit} aria-busy={busy}>
        <label className="visually-hidden" htmlFor="newsletter-email">البريد الإلكتروني للاشتراك</label>
        <input type="email" id="newsletter-email" name="email" placeholder="بريدك الإلكتروني" autoComplete="email" maxLength={254} required />
        <button type="submit" disabled={busy}>{busy ? "جارٍ الاشتراك…" : "اشتراك"}</button>
      </form>
      <FormFeedback error={error} success={success} className={footerCx("public_form_message")} errorClass={footerCx("is_error")} />
    </div>
  );
}
