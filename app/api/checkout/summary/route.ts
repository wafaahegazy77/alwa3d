import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getCheckoutSummary } from "@/lib/api/server";

export async function GET(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لإتمام الطلب." }, { status: 401 });

  const query = new URL(request.url).searchParams;
  const rawId = query.get("address_id");
  const addressId = rawId ? Number(rawId) : undefined;
  if (addressId !== undefined && (!Number.isInteger(addressId) || addressId < 1)) {
    return NextResponse.json({ success: false, message: "العنوان غير صالح." }, { status: 400 });
  }
  const summary = await getCheckoutSummary(token, addressId, query.get("coupon_code")?.trim() || undefined);
  if (!summary) return NextResponse.json({ success: false, message: "تعذر تحميل ملخص الطلب." }, { status: 502 });
  return NextResponse.json({ success: true, data: summary });
}
