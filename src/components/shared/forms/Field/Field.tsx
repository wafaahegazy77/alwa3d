"use client";
import { useId, type ComponentProps, type ReactNode } from "react";
import { scoped } from "@/lib/utils/cx";
import styles from "./Field.module.scss";
const own = scoped(styles);
const cx = (names: string) => `${own(names)} ${names}`;

export function Field({ label, icon, hint, action, actionRowClass, children, ...input }: ComponentProps<"input"> & {
  label: ReactNode;
  icon?: string;
  hint?: string;
  /** Shown beside the input, inside a row with `actionRowClass`. */
  action?: ReactNode;
  actionRowClass?: string;
}) {
  const fallbackId = useId();
  const id = input.id ?? fallbackId;
  const control = (
    <div className={cx("auth_input_wrap")}>
      <input {...input} id={id} aria-describedby={hint ? `${id}-hint` : undefined} />
      {icon && <span className={cx("auth_input_icon")} aria-hidden="true"><i className={`fa-light ${icon}`} /></span>}
      {children}
    </div>
  );
  return (
    <div className={cx("auth_field")}>
      <label htmlFor={id}>{label}</label>
      {action ? <div className={actionRowClass}>{control}{action}</div> : control}
      {hint && <small className={cx("field_hint")} id={`${id}-hint`}>{hint}</small>}
    </div>
  );
}
