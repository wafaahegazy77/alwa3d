"use client";
import type { ComponentProps } from "react";
import styles from "./SubmitButton.module.scss";

export function SubmitButton({ busy, busyText, children, className = "", ...button }: ComponentProps<"button"> & { busy: boolean; busyText: string }) {
  return (
    <button {...button} type="submit" className={`${`${styles.auth_submit} auth_submit`} ${className}`} disabled={busy || button.disabled} aria-busy={busy}>
      <span>{busy ? busyText : children}</span>
      {busy ? <i className={`fa-light fa-spinner-third ${styles.spinner}`} aria-hidden="true" /> : <i className="fa-light fa-arrow-left" aria-hidden="true" />}
    </button>
  );
}
