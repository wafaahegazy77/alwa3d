import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

export async function POST(_request: Request, { params }: { params: Promise<{ notificationId: string }> }) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول أولاً." }, { status: 401 });
  const { notificationId } = await params;
  if (!/^\d+$/.test(notificationId) || !Number.isSafeInteger(Number(notificationId)) || Number(notificationId) < 1) {
    return NextResponse.json({ success: false, message: "الإشعار غير صالح." }, { status: 400 });
  }
  const result = await postApiData<null>(`notifications/${notificationId}/read`, undefined, token);
  return NextResponse.json({ success: result.success, message: result.message || (result.success ? null : "تعذر تحديث الإشعار.") }, { status: result.success ? 200 : result.status >= 400 ? result.status : 502 });
}
