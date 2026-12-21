import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

type LoginPayload = { email?: string; password?: string; remember?: boolean };
type LoginData = {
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
  let payload: LoginPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("البيانات المرسلة غير صالحة.");
    }
    payload = body as LoginPayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!email || !password) return invalid("أدخل البريد الإلكتروني وكلمة المرور.");

  const result = await postApiData<LoginData>("auth/login", {
    email,
    password,
    remember: payload.remember === true,
  });
  if (!result.success) {
    return invalid(result.message || "تعذر تسجيل الدخول.", result.status >= 400 ? result.status : 400, result.errors);
  }
  if (!result.data?.access_token) return invalid("تعذر إنشاء جلسة الدخول.", 502);

  const { access_token, ...publicData } = result.data;
  const response = NextResponse.json({ success: true, message: result.message, data: publicData });
  response.cookies.set("alwaad_access_token", result.data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(payload.remember === true ? { maxAge: Math.max(60, result.data.expires_in || 60 * 60 * 24 * 30) } : {}),
  });
  return response;
}
