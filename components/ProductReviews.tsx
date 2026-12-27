"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ApiProductReview, ReviewPagination, ReviewSummary } from "@/lib/api/server";

type ReviewView = { reviews: ApiProductReview[]; summary: ReviewSummary | null; pagination: ReviewPagination };

function Stars({ rating }: { rating: number }) {
  return <span className="review_stars" aria-label={`${rating} من 5`} dir="ltr">
    {[1, 2, 3, 4, 5].map(star => <i key={star} aria-hidden="true" className={`fa-solid fa-star${star <= Math.round(rating) ? " active" : ""}`}/>)}
  </span>;
}

export default function ProductReviews({ productId, loggedIn, canReview, initial }: { productId: number; loggedIn: boolean; canReview?: boolean; initial: ReviewView | null }) {
  const router = useRouter();
  const [view, setView] = useState(initial);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const attempt = useRef<{ fingerprint: string; key: string } | null>(null);
  const locked = useRef(false);

  async function load(page: number, append = false) {
    const response = await fetch(`/api/products/${productId}/reviews?page=${page}`, { cache: "no-store" });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.success) throw new Error(result?.message || "تعذر تحميل التقييمات.");
    const next = result.data as ReviewView;
    setView(previous => append && previous ? { ...next, reviews: [...previous.reviews, ...next.reviews.filter(item => !previous.reviews.some(old => old.id === item.id))] } : next);
  }
  async function loadPage(page: number, append = false) {
    if (locked.current) return;
    locked.current = true; setBusy(true); setMessage(""); setFailed(false);
    try { await load(page, append); }
    catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : "تعذر تحميل التقييمات."); }
    finally { locked.current = false; setBusy(false); }
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    if (!rating) { setFailed(true); setMessage("اختر عدد النجوم أولاً."); return; }
    const fingerprint = JSON.stringify({ rating, comment: comment.trim() });
    if (attempt.current?.fingerprint !== fingerprint) attempt.current = { fingerprint, key: crypto.randomUUID() };
    locked.current = true; setBusy(true); setMessage("");
    try {
      const response = await fetch(`/api/products/${productId}/reviews`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rating, comment: comment.trim(), idempotency_key: attempt.current.key }) });
      if (response.status === 401) {
        window.location.assign(`/auth?next=${encodeURIComponent(`/products/${productId}`)}`);
        return;
      }
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        const errors = result?.errors && typeof result.errors === "object" ? Object.values(result.errors).flat().filter(value => typeof value === "string").join(" ") : "";
        throw new Error(errors || result?.message || "تعذر إرسال التقييم.");
      }
      attempt.current = null; setOpen(false); setRating(0); setComment(""); setFailed(false);
      setMessage(result.message || "تم إرسال تقييمك بنجاح.");
      router.refresh();
      try { await load(1); }
      catch { setMessage("تم إرسال تقييمك. حدّث الصفحة لعرض التقييمات الجديدة."); }
    } catch (error) { setFailed(true); setMessage(error instanceof Error ? error.message : "تعذر إرسال التقييم."); }
    finally { locked.current = false; setBusy(false); }
  }

  const summary = view?.summary;
  return <section className="prod_reviews_sec section pt-4"><div className="container">
    <div className="reviews_heading"><h2 className="reviews_section_title fsz-35 fw-500">تقييمات العملاء</h2>
      {loggedIn && canReview === false ? <span>التقييم غير متاح لهذا الحساب حاليًا.</span> : loggedIn ? <button type="button" className="butn primary_border_butn" disabled={busy} onClick={() => { setOpen(!open); setMessage(""); }}>{open ? "إغلاق" : "اكتب تقييمك"}</button>
        : <a className="butn primary_border_butn" href={`/auth?next=${encodeURIComponent(`/products/${productId}`)}`}>سجّل الدخول للتقييم</a>}
    </div>
    {open && <form className="product_review_form" onSubmit={submit}>
      <fieldset><legend>تقييمك من 5</legend><div className="product_review_choices" dir="ltr">
        {[1, 2, 3, 4, 5].map(star => <label key={star}><input type="radio" name="rating" value={star} checked={rating === star} onChange={() => setRating(star)} required/><i aria-hidden="true" className={`fa-solid fa-star${star <= rating ? " active" : ""}`}/><span className="visually-hidden">{star} من 5</span></label>)}
      </div></fieldset>
      <label htmlFor="review-comment">تعليقك</label><textarea id="review-comment" className="form-control" value={comment} maxLength={10000} onChange={event => setComment(event.target.value)} placeholder="شاركنا تجربتك"/>
      <button type="submit" className="butn primary_border_butn" disabled={busy}>{busy ? "جارٍ الإرسال…" : "إرسال التقييم"}</button>
    </form>}
    {message && <p role={failed ? "alert" : "status"} className={failed ? "is_error" : ""}>{message}</p>}
    {!view ? <div><p>تعذر تحميل التقييمات.</p><button type="button" disabled={busy} onClick={() => void loadPage(1)}>إعادة المحاولة</button></div> : <div className="row g-4">
      {summary && <aside className="col-lg-4"><div className="reviews_summary">
        <div className="reviews_score">{summary.count ? summary.average.toFixed(1) : "—"}</div>
        <div className="reviews_score_meta"><span>{summary.count} تقييم</span></div>
        <div className="rating_breakdown">{[5, 4, 3, 2, 1].map(star => {
          const count = summary.distribution[String(star)] || 0;
          return <div className="rating_row" key={star}><span className="rating_label">{star} ★</span><div className="rating_track"><span style={{ width: `${summary.count ? count / summary.count * 100 : 0}%` }}/></div><span className="rating_count">{count}</span></div>;
        })}</div>
      </div></aside>}
      <div className={summary ? "col-lg-8" : "col-12"}><div className="reviews_list">
        {view.reviews.length === 0 && <p>لا توجد تقييمات لهذا المنتج حتى الآن.</p>}
        {view.reviews.map(review => <article className="review_card" key={review.id}>
          <div className="review_card_top"><div className="review_user"><span className="review_avatar">{review.customer_initial || review.customer_name?.charAt(0) || "؟"}</span><strong className="review_user_name">{review.customer_name}</strong></div><Stars rating={review.rating}/></div>
          {review.comment && <p className="review_text">{review.comment}</p>}
          {review.created_at && <time dateTime={review.created_at}>{review.created_at.slice(0, 10)}</time>}
        </article>)}
      </div>
      {view.pagination.has_more_pages && <div className="reviews_more"><button type="button" className="reviews_more_btn" disabled={busy} onClick={() => void loadPage(view.pagination.current_page + 1, true)}>{busy ? "جارٍ التحميل…" : "عرض المزيد من التقييمات"}</button></div>}
      </div>
    </div>}
  </div></section>;
}
