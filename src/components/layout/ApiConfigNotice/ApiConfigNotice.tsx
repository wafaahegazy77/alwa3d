import { apiConfigProblems } from "@/lib/api/config";

/** Development only: says which settings are missing, since every section then looks like a failed request. */
export default function ApiConfigNotice() {
  if (process.env.NODE_ENV === "production") return null;
  const problems = apiConfigProblems();
  if (!problems.length) return null;
  return (
    <div role="alert" dir="rtl" style={{ position: "fixed", insetInline: 0, bottom: 0, zIndex: 3000, padding: "12px 20px", background: "#8c1d18", color: "#fff", fontSize: 14, textAlign: "center" }}>
      إعدادات ناقصة في <code dir="ltr">.env.local</code>: <b dir="ltr">{problems.join(", ")}</b>. كل طلبات الـ API هتفشل لحد ما تضيفها وتعيد تشغيل السيرفر.
    </div>
  );
}
