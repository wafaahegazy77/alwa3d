import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { patchApiData, type ApiUserProfile } from "@/lib/api/server";

type ProfileUpdatePayload = { name?: string; phone?: string };

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json(
    { success: false, message, ...(errors !== undefined ? { errors } : {}) },
    { status },
  );
}

export async function PATCH(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لتعديل بياناتك.", 401);

  let payload: ProfileUpdatePayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return invalid("البيانات المرسلة غير صالحة.");
    }
    payload = body as ProfileUpdatePayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  if (!name || !phone) return invalid("أدخل الاسم ورقم الجوال.");

  const result = await patchApiData<ApiUserProfile>("users/me", { name, phone }, token);
  if (!result.success || !result.data) {
    return invalid(result.message || "تعذر حفظ بياناتك.", result.status >= 400 ? result.status : 400, result.errors);
  }

  return NextResponse.json({ success: true, message: result.message, data: result.data });
}
