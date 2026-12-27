import { NextRequest, NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

type ResetAction = "send" | "verify" | "reset";
type ResetPayload = {
  action?: ResetAction;
  email?: string;
  code?: string;
  password?: string;
  password_confirmation?: string;
};
type SendOtpData = { expires_in?: number; destination?: string };
type VerifyOtpData = { otp_token?: string };

const RESET_COOKIE = "alwaad_password_reset_token";

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json(
    { success: false, message, ...(errors !== undefined ? { errors } : {}) },
    { status },
  );
}

export async function POST(request: NextRequest) {
  let payload: ResetPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("البيانات المرسلة غير صالحة.");
    }
    payload = body as ResetPayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  if (!email) return invalid("أدخل البريد الإلكتروني.");

  if (payload.action === "send") {
    const result = await postApiData<SendOtpData>("auth/password/send-otp", { email });
    if (!result.success) {
      return invalid(result.message || "تعذر إرسال رمز الاستعادة.", result.status >= 400 ? result.status : 400, result.errors);
    }
    return NextResponse.json({ success: true, message: result.message, data: { expires_in: result.data?.expires_in, destination: result.data?.destination } });
  }

  if (payload.action === "verify") {
    const code = typeof payload.code === "string" ? payload.code.trim() : "";
    if (!/^\d{4}$/.test(code)) return invalid("أدخل رمز التأكيد المكوّن من 4 أرقام.");

    const result = await postApiData<VerifyOtpData>("auth/password/verify-otp", { email, code });
    if (!result.success) {
      return invalid(result.message || "تعذر التحقق من الرمز.", result.status >= 400 ? result.status : 400, result.errors);
    }
    if (!result.data?.otp_token) return invalid("تعذر بدء تغيير كلمة المرور.", 502);

    const response = NextResponse.json({ success: true, message: result.message });
    response.cookies.set(RESET_COOKIE, result.data.otp_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth/forgot-password",
      maxAge: 600,
    });
    return response;
  }

  if (payload.action === "reset") {
    const otpToken = request.cookies.get(RESET_COOKIE)?.value;
    const password = typeof payload.password === "string" ? payload.password : "";
    const passwordConfirmation = typeof payload.password_confirmation === "string"
      ? payload.password_confirmation
      : "";
    if (!otpToken) return invalid("انتهت صلاحية التحقق. أرسل رمزًا جديدًا.", 401);
    if (!password || !passwordConfirmation) return invalid("أدخل كلمة المرور الجديدة وتأكيدها.");

    const result = await postApiData<null>("auth/password/reset", {
      otp_token: otpToken,
      email,
      password,
      password_confirmation: passwordConfirmation,
    });
    if (!result.success) {
      return invalid(result.message || "تعذر تغيير كلمة المرور.", result.status >= 400 ? result.status : 400, result.errors);
    }

    const response = NextResponse.json({ success: true, message: result.message });
    response.cookies.set(RESET_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/auth/forgot-password",
      maxAge: 0,
    });
    return response;
  }

  return invalid("طلب استعادة كلمة المرور غير معروف.");
}
