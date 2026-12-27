import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, type ApiUserProfile } from "@/lib/api/server";

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لتغيير البريد الإلكتروني.", 401);
  let payload: { action?: unknown; email?: unknown; code?: unknown };
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body;
  } catch { return invalid("البيانات المرسلة غير صالحة."); }
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return invalid("أدخل بريدًا إلكترونيًا صحيحًا.");
  if (payload.action !== "send" && payload.action !== "verify") return invalid("الطلب غير صالح.");
  const code = typeof payload.code === "string" ? payload.code.trim() : "";
  if (payload.action === "verify" && !/^\d{4}$/.test(code)) return invalid("أدخل رمز التأكيد المكوّن من 4 أرقام.");
  const result = payload.action === "send"
    ? await postApiData<{ expires_in?: number; destination?: string }>("users/me/email/send-otp", { email }, token)
    : await postApiData<ApiUserProfile>("users/me/email/verify-otp", { email, code }, token);
  if (!result.success) return invalid(result.message || "تعذر إكمال تغيير البريد الإلكتروني.", result.status >= 400 ? result.status : 502, result.errors);
  return NextResponse.json({ success: true, message: result.message, ...(payload.action === "verify" ? { data: result.data } : {}) });
}
