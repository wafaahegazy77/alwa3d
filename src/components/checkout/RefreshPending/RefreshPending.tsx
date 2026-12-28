"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const LIMIT = 10;

/** Asks for the payment status again every 6 seconds, for one minute. It only reads. */
export default function RefreshPending() {
  const router = useRouter();
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (tries >= LIMIT) return;
    const timer = window.setTimeout(() => { router.refresh(); setTries(tries + 1); }, 6000);
    return () => window.clearTimeout(timer);
  }, [router, tries]);
  return tries < LIMIT ? <p role="status" className="fsz-14">جارٍ التحقق من حالة الدفع…</p>
    : <p role="status" className="fsz-14">لم يصل التأكيد بعد. راجع «طلباتي» بعد دقائق، أو تواصل معنا إذا خُصم المبلغ.</p>;
}
