import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout/AuthLayout";
import ForgotPassword from "@/components/auth/recovery/ForgotPassword/ForgotPassword";

export const metadata: Metadata = { title: "استعادة كلمة المرور | الوعد" };

export default function ForgotPasswordPage() {
  return <AuthLayout><ForgotPassword /></AuthLayout>;
}
