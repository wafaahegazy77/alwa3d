import type { Metadata } from "next";
import AuthPanel from "@/components/auth/session/AuthPanel/AuthPanel";
import AuthLayout from "@/components/auth/AuthLayout/AuthLayout";

export const metadata: Metadata = { title: "تسجيل الدخول | الوعد" };

export default function AuthPage() {
  return <AuthLayout><AuthPanel /></AuthLayout>;
}
