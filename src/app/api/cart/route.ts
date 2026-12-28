import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteApiData, getCart, withCartImages, type ApiCart } from "@/lib/api/server";

export async function GET(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لعرض سلتك." }, { status: 401 });
  const data = await getCart(token, new URL(request.url).searchParams.get("coupon_code")?.trim() || undefined);
  if (!data) return NextResponse.json({ success: false, message: "تعذر تحميل السلة." }, { status: 502 });
  return NextResponse.json({ success: true, data });
}

export async function DELETE() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لإفراغ السلة." }, { status: 401 });
  const result = await deleteApiData<ApiCart>("cart", token);
  if (!result.success) {
    return NextResponse.json({ success: false, message: result.message || "تعذر إفراغ السلة.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  }
  return NextResponse.json({ success: true, message: result.message, data: result.data ? withCartImages(result.data) : null });
}
