import type { Metadata } from "next";
import LegalPage from "@/components/cms/LegalPage/LegalPage";
export const metadata: Metadata = { title: "الشروط والأحكام | الوعد" };
export default function TermsPage() { return <LegalPage pageKey="terms" fallbackTitle="الشروط والأحكام" />; }
