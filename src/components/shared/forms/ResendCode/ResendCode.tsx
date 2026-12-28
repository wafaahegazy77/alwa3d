"use client";

import { useEffect, useRef, useState } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { errorText } from "@/lib/services/request";

/** Counts down from a minute, then offers to send the code again. */
export default function ResendCode({ onResend, onError, disabled, className }: {
  onResend: () => Promise<unknown>;
  onError: (message: string) => void;
  disabled?: boolean;
  className: string;
}) {
  const { left, text, start } = useCountdown();
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => { start(); }, [start]);

  const resend = async () => {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    onError("");
    try {
      await onResend();
      start();
    } catch (error) { onError(errorText(error, "تعذر إعادة إرسال الرمز.")); }
    finally {
      locked.current = false;
      setBusy(false);
    }
  };

  return (
    <div className={className}>
      {left > 0 ? <><span>لم يصلك الرمز؟ إعادة الإرسال بعد</span> <strong role="timer">{text}</strong></>
        : <button type="button" disabled={busy || disabled} onClick={() => void resend()}>{busy ? "جارٍ الإرسال…" : "إعادة إرسال الرمز"}</button>}
    </div>
  );
}
