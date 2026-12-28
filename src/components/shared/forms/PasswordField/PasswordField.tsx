"use client";
import { useState, type ComponentProps } from "react";
import { Field } from "@/components/shared/forms/Field/Field";
import styles from "./PasswordField.module.scss";

export function PasswordField(props: Omit<ComponentProps<typeof Field>, "type" | "icon">) {
  const [visible, setVisible] = useState(false);
  return (
    <Field {...props} type={visible ? "text" : "password"}>
      <button className={`${styles.auth_password_toggle} auth_password_toggle`} type="button" aria-pressed={visible}
        aria-label={visible ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
        // Keeps the caret where it was in the field.
        onMouseDown={(event) => event.preventDefault()} onClick={() => setVisible(!visible)}>
        <i className={`fa-light ${visible ? "fa-eye-slash" : "fa-eye"}`} aria-hidden="true" />
      </button>
    </Field>
  );
}
