import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

type RegisterAction = "send" | "resend" | "verify";
type RegisterPayload = {
  action?: RegisterAction;
  name?: string;
  phone?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
  code?: string;
};
type SendOtpData = { expires_in?: number; destination?: string };
type VerifyOtpData = {
  access_token?: string;
  expires_in?: number;
  user?: { id: number; name: string; email: string };
};

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json(
    { success: false, message, ...(errors !== undefined ? { errors } : {}) },
    { status },
  );
}

export async function POST(request: Request) {
  let payload: RegisterPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("البيانات المرسلة غير صالحة.");
    }
    payload = body as RegisterPayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  if (!email) return invalid("أدخل البريد الإلكتروني.");

  if (payload.action === "send") {
    const { name, phone, password, password_confirmation } = payload;
    if (
      typeof name !== "string" || !name.trim() ||
      typeof phone !== "string" || !phone.trim() ||
      typeof password !== "string" || !password ||
      typeof password_confirmation !== "string" || !password_confirmation
    ) {
      return invalid("أكمل بيانات التسجيل المطلوبة.");
    }

    const result = await postApiData<SendOtpData>("auth/register/send-otp", {
      name: name.trim(),
      phone: phone.trim(),
      email,
      password,
      password_confirmation,
    });
    if (!result.success) return invalid(result.message || "تعذر إرسال رمز التحقق.", result.status >= 400 ? result.status : 400, result.errors);
    return NextResponse.json({ success: true, message: result.message, data: { expires_in: result.data?.expires_in, destination: result.data?.destination } });
  }

  if (payload.action === "resend") {
    const result = await postApiData<SendOtpData>("auth/otp/resend", { email, context: "register" });
    if (!result.success) return invalid(result.message || "تعذر إعادة إرسال رمز التحقق.", result.status >= 400 ? result.status : 400, result.errors);
    return NextResponse.json({ success: true, message: result.message, data: { expires_in: result.data?.expires_in, destination: result.data?.destination } });
  }

  if (payload.action === "verify") {
    const code = typeof payload.code === "string" ? payload.code.trim() : "";
    if (!code || !/^\d{4}$/.test(code)) return invalid("أدخل رمز التحقق المكوّن من 4 أرقام.");

    const result = await postApiData<VerifyOtpData>("auth/register/verify-otp", { email, code });
    if (!result.success) return invalid(result.message || "تعذر تأكيد رمز التحقق.", result.status >= 400 ? result.status : 400, result.errors);
    if (!result.data?.access_token) return invalid("تم التحقق لكن تعذر إنشاء جلسة الدخول.", 502);

    const { access_token, ...publicData } = result.data;
    const response = NextResponse.json({ success: true, message: result.message, data: publicData });
    response.cookies.set("alwaad_access_token", result.data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.max(60, result.data.expires_in || 60 * 60 * 24 * 30),
    });
    return response;
  }

  return invalid("طلب التسجيل غير معروف.");
}
