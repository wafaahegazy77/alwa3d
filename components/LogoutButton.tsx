"use client";

import { useState } from "react";

export default function LogoutButton() {
  const [busy, setBusy] = useState(false);
  async function logout() {
    if (!window.confirm("هل تريد تسجيل الخروج؟")) return;
    setBusy(true);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      window.location.assign("/");
    } catch {
      setBusy(false);
      window.alert("تعذر تسجيل الخروج. حاول مرة أخرى.");
    }
  }
  return <button type="button" className="profile_logout" disabled={busy} onClick={logout}><i className="fa-light fa-arrow-right-from-bracket"></i><span>تسجيل الخروج</span></button>;
}
