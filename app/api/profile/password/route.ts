import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

type PasswordPayload = {
  old_password?: string;
  password?: string;
  password_confirmation?: string;
};

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json(
    { success: false, message, ...(errors !== undefined ? { errors } : {}) },
    { status },
  );
}

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لتغيير كلمة المرور.", 401);

  let payload: PasswordPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("البيانات المرسلة غير صالحة.");
    }
    payload = body as PasswordPayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const oldPassword = typeof payload.old_password === "string" ? payload.old_password : "";
  const password = typeof payload.password === "string" ? payload.password : "";
  const passwordConfirmation = typeof payload.password_confirmation === "string"
    ? payload.password_confirmation
    : "";
  if (!oldPassword || !password || !passwordConfirmation) {
    return invalid("أكمل حقول كلمة المرور المطلوبة.");
  }
  if (password !== passwordConfirmation) return invalid("كلمتا المرور الجديدتان غير متطابقتين.");

  const result = await postApiData<null>("users/me/password", {
    old_password: oldPassword,
    password,
    password_confirmation: passwordConfirmation,
  }, token);
  if (!result.success) {
    return invalid(result.message || "تعذر تغيير كلمة المرور.", result.status >= 400 ? result.status : 400, result.errors);
  }

  return NextResponse.json({ success: true, message: result.message || "تم تغيير كلمة المرور بنجاح." });
}
