"use client";

import { useEffect, useState } from "react";

export default function CopyOrderNumber({ number, className }: { number: string; className: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return (
    <button type="button" className={className} aria-label={copied ? "تم نسخ رقم الطلب" : "نسخ رقم الطلب"}
      onClick={() => { navigator.clipboard?.writeText(number).then(() => setCopied(true)).catch(() => { /* The number stays selectable. */ }); }}>
      <i className={`fa-light ${copied ? "fa-check" : "fa-copy"}`} aria-hidden="true" />
    </button>
  );
}
