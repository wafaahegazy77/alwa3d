"use client";

import { useRef, useState } from "react";
import { useStepMotion } from "@/hooks/useStepMotion";
import { continueAfterAuth, register, type RegisterValues } from "@/lib/services/auth";
import { scoped } from "@/lib/utils/cx";
import styles from "../styles/Auth.module.scss";
import LoginForm from "../LoginForm/LoginForm";
import OtpStep from "../OtpStep/OtpStep";
import RegisterForm from "../RegisterForm/RegisterForm";

const cx = scoped(styles);
const tabs = [{ id: "login", label: "تسجيل الدخول" }, { id: "register", label: "حساب جديد" }] as const;
type Mode = (typeof tabs)[number]["id"];

export default function AuthPanel() {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("login");
  const [pendingEmail, setPendingEmail] = useState("");
  const step = pendingEmail ? 2 : mode === "register" ? 1 : 0;
  useStepMotion(root, step);

  const sendCode = async (values: RegisterValues) => {
    await register.send(values);
    setPendingEmail(values.email);
  };

  return (
    <div className={cx("auth_card")} ref={root}>
      <div data-motion-part="header" className={cx("auth_card_head")}>
        <div className={cx("auth_brand")}><img src="/images/logo.png" alt="الوعد" /></div>
        <div className={cx("auth_head_text")}>
          <span className={cx("auth_greeting")}>أهلًا بيك</span>
          <h1 className={cx("auth_title fw-700 mb-0")}>سجل بياناتك معنا</h1>
        </div>
      </div>

      {/* Both forms stay mounted, so going back to edit the email keeps what was typed. */}
      <div hidden={!!pendingEmail}>
        <div className={cx("auth_tabs")} role="tablist" aria-label="الدخول أو إنشاء حساب">
          {tabs.map(({ id, label }) => (
            <button key={id} type="button" role="tab" id={`${id}Tab`} aria-controls={`${id}Panel`} aria-selected={mode === id}
              tabIndex={mode === id ? 0 : -1} className={cx("auth_tab", mode === id && "active")} onClick={() => setMode(id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                const other = id === "login" ? "register" : "login";
                setMode(other);
                document.getElementById(`${other}Tab`)?.focus();
              }}>{label}</button>
          ))}
        </div>
        <div className={cx("auth_forms")}>
          <div role="tabpanel" id="loginPanel" aria-labelledby="loginTab" hidden={mode !== "login"}>
            <LoginForm onRegister={() => setMode("register")} />
          </div>
          <div role="tabpanel" id="registerPanel" aria-labelledby="registerTab" hidden={mode !== "register"}>
            <RegisterForm onSubmit={sendCode} onLogin={() => setMode("login")} />
          </div>
        </div>
      </div>

      {pendingEmail && (
        <OtpStep email={pendingEmail} onEdit={() => setPendingEmail("")} onResend={() => register.resend(pendingEmail)}
          onVerify={async (code) => {
            await register.verify(pendingEmail, code);
            await continueAfterAuth();
          }} />
      )}
    </div>
  );
}
