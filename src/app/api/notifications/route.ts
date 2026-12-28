import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getNotificationsView } from "@/lib/api/server";

export async function GET(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول أولاً." }, { status: 401 });
  const query = new URL(request.url).searchParams;
  const page = Number(query.get("page") || 1);
  const filter = query.get("filter") || "all";
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000 || (filter !== "all" && filter !== "unread")) {
    return NextResponse.json({ success: false, message: "طلب غير صالح." }, { status: 400 });
  }
  const result = await getNotificationsView(token, page, filter);
  return NextResponse.json(result, { status: result.status });
}
