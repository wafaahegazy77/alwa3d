import { safeNext } from "@/lib/utils/safe-next.mjs";
import { toApiPhone } from "@/lib/utils/phone.mjs";
import { mergeGuestCart } from "./guest-cart";
import { requestJson } from "./request";

export type RegisterValues = { name: string; email: string; phone: string; password: string; password_confirmation: string };

const post = (url: string, body: unknown) => requestJson(url, { method: "POST", body });

export const login = (values: { email: string; password: string; remember: boolean }) => post("/api/auth/login", values);

export const register = {
  send: (values: RegisterValues) => post("/api/auth/register", { action: "send", ...values, phone: toApiPhone(values.phone) }),
  resend: (email: string) => post("/api/auth/register", { action: "resend", email }),
  verify: (email: string, code: string) => post("/api/auth/register", { action: "verify", email, code }),
};

export const forgotPassword = {
  send: (email: string) => post("/api/auth/forgot-password", { action: "send", email }),
  verify: (email: string, code: string) => post("/api/auth/forgot-password", { action: "verify", email, code }),
  reset: (email: string, password: string, password_confirmation: string) =>
    post("/api/auth/forgot-password", { action: "reset", email, password, password_confirmation }),
};

export const logout = () => post("/api/auth/logout", undefined);

/** Moves the guest cart into the account, then continues to the requested page. */
export async function continueAfterAuth() {
  // The cart page retries the merge and explains anything that could not be moved.
  try { await mergeGuestCart(); }
  catch { window.location.assign("/cart"); return; }
  window.location.assign(safeNext(new URLSearchParams(window.location.search).get("next"), window.location.origin));
}
