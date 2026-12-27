import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAreas } from "@/lib/api/server";

export async function GET(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لعرض الأحياء." }, { status: 401 });

  const cityId = Number(new URL(request.url).searchParams.get("city_id"));
  if (!Number.isInteger(cityId) || cityId < 1) {
    return NextResponse.json({ success: false, message: "اختر مدينة صحيحة." }, { status: 400 });
  }

  const data = await getAreas(token, cityId);
  if (!data) return NextResponse.json({ success: false, message: "تعذر تحميل الأحياء." }, { status: 502 });
  return NextResponse.json({ success: true, data });
}
