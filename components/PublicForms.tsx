"use client";

import { useRef, useState } from "react";

async function sendForm(url: string, data: Record<string, FormDataEntryValue>) {
  const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) {
    const errors = result?.errors && typeof result.errors === "object"
      ? Object.values(result.errors).flat().filter(value => typeof value === "string").join(" ") : "";
    throw new Error(errors || result?.message || "تعذر الإرسال. حاول مرة أخرى.");
  }
  return result.message as string | undefined;
}

export function ContactForm({ children }: { children: React.ReactNode }) {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    locked.current = true; setBusy(true); setMessage(""); setFailed(false);
    if (button) button.disabled = true;
    try {
      const result = await sendForm("/api/contact", data);
      form.reset();
      setMessage(result || "تم إرسال رسالتك بنجاح.");
    } catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : "تعذر إرسال الرسالة."); }
    finally { locked.current = false; setBusy(false); if (button) button.disabled = false; }
  }
  return <form className="contact_form" onSubmit={submit} aria-busy={busy}>
    {children}
    {message && <p className={`public_form_message${failed ? " is_error" : ""}`} role={failed ? "alert" : "status"}>{message}</p>}
  </form>;
}

export function NewsletterForm() {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    locked.current = true; setBusy(true); setMessage(""); setFailed(false);
    try {
      const result = await sendForm("/api/newsletter/subscribe", data);
      form.reset(); setMessage(result || "تم الاشتراك في النشرة البريدية.");
    } catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : "تعذر الاشتراك في النشرة."); }
    finally { locked.current = false; setBusy(false); }
  }
  return <div className="footer_newsletter">
    <h6 className="footer_title">النشرة البريدية</h6>
    <form onSubmit={submit} aria-busy={busy}>
      <label className="visually-hidden" htmlFor="newsletter-email">البريد الإلكتروني للاشتراك</label>
      <input type="email" id="newsletter-email" name="email" placeholder="بريدك الإلكتروني" autoComplete="email" required disabled={busy}/>
      <button type="submit" disabled={busy}>{busy ? "جارٍ الاشتراك…" : "اشتراك"}</button>
    </form>
    {message && <p className={`public_form_message${failed ? " is_error" : ""}`} role={failed ? "alert" : "status"}>{message}</p>}
  </div>;
}
