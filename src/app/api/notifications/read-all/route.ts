import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

export async function POST() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول أولاً." }, { status: 401 });
  const result = await postApiData<null>("notifications/read-all", undefined, token);
  return NextResponse.json({ success: result.success, message: result.message || (result.success ? null : "تعذر تحديث الإشعارات.") }, { status: result.success ? 200 : result.status >= 400 ? result.status : 502 });
}
