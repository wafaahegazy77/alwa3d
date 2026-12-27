import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "سياسة الخصوصية | الوعد" };
export default function PolicyPage() { return <LegalPage pageKey="privacy" fallbackTitle="سياسة الخصوصية" />; }
