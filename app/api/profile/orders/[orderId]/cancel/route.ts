import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, type ApiCheckoutOrder } from "@/lib/api/server";

export async function POST(request: Request, { params }: { params: Promise<{ orderId: string }> }) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لإلغاء الطلب." }, { status: 401 });
  const { orderId } = await params;
  if (!/^\d+$/.test(orderId) || Number(orderId) < 1) return NextResponse.json({ success: false, message: "رقم الطلب غير صالح." }, { status: 400 });
  let body: { reason?: string; other_reason?: string; idempotency_key?: string };
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    body = value as typeof body;
  } catch {
    return NextResponse.json({ success: false, message: "بيانات الإلغاء غير صالحة." }, { status: 400 });
  }
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  const other = typeof body.other_reason === "string" ? body.other_reason.trim() : "";
  const key = typeof body.idempotency_key === "string" ? body.idempotency_key : "";
  if (!reason || (reason === "other" && !other) || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(key)) {
    return NextResponse.json({ success: false, message: "اختر سبب الإلغاء واكتب التفاصيل عند اختيار سبب آخر." }, { status: 400 });
  }
  const result = await postApiData<ApiCheckoutOrder>(`orders/${orderId}/cancel`, { reason, ...(reason === "other" ? { other_reason: other } : {}) }, token, key);
  if (!result.success) return NextResponse.json({ success: false, message: result.message || "تعذر إلغاء الطلب.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  return NextResponse.json({ success: true, data: result.data, message: result.message });
}
