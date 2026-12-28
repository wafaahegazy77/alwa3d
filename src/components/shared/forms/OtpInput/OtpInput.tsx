"use client";

import { useEffect, useRef } from "react";

const LENGTH = 4;
const LABELS = ["الرقم الأول", "الرقم الثاني", "الرقم الثالث", "الرقم الرابع"];

/** Four one-digit boxes that behave as one field: typing, deleting, arrows, paste and SMS autofill. */
export default function OtpInput({ value, onChange, disabled, invalid, className, invalidClass = "" }: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  className: string;
  invalidClass?: string;
}) {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: LENGTH }, (_, index) => value[index]?.trim() ?? "");
  const focus = (index: number) => inputs.current[Math.max(0, Math.min(index, LENGTH - 1))]?.focus();

  useEffect(() => { focus(0); }, []);

  const write = (index: number, text: string) => {
    const typed = text.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660)).replace(/\D/g, "");
    const next = [...digits];
    if (!typed) next[index] = "";
    // A single box can receive several digits from autofill or a paste.
    else [...(typed.length > 1 && digits[index] && typed.length === 2 ? typed.slice(-1) : typed)].forEach((digit, offset) => {
      if (index + offset < LENGTH) next[index + offset] = digit;
    });
    onChange(next.map((digit) => digit || " ").join("").trimEnd());
    if (typed) focus(index + (typed.length === 2 && digits[index] ? 1 : typed.length));
  };

  return (
    <div className={className} dir="ltr" role="group" aria-label="رمز التأكيد">
      {digits.map((digit, index) => (
        <input key={index} ref={(element) => { inputs.current[index] = element; }} type="text" inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"} aria-label={LABELS[index]} aria-invalid={invalid || undefined}
          className={invalid ? invalidClass : undefined} value={digit} disabled={disabled} required
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => write(index, event.target.value)}
          onPaste={(event) => { event.preventDefault(); write(0, event.clipboardData.getData("text")); }}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digit) { event.preventDefault(); write(Math.max(0, index - 1), ""); focus(index - 1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); focus(index - 1); }
            if (event.key === "ArrowRight") { event.preventDefault(); focus(index + 1); }
          }} />
      ))}
    </div>
  );
}

export const isCompleteOtp = (value: string) => new RegExp(`^\\d{${LENGTH}}$`).test(value);
