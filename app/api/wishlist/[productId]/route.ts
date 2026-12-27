import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, type ApiWishlistToggle } from "@/lib/api/server";

export async function POST(_request: Request, { params }: { params: Promise<{ productId: string }> }) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول أولاً." }, { status: 401 });
  const { productId } = await params;
  if (!/^\d+$/.test(productId) || !Number.isSafeInteger(Number(productId)) || Number(productId) < 1) {
    return NextResponse.json({ success: false, message: "المنتج غير صالح." }, { status: 400 });
  }
  const result = await postApiData<ApiWishlistToggle>(`wishlist/${productId}`, undefined, token);
  if (!result.success || !result.data) {
    return NextResponse.json({ success: false, message: result.message || "تعذر تحديث المفضلة." }, { status: result.status >= 400 ? result.status : 400 });
  }
  return NextResponse.json({ success: true, data: result.data, message: result.message });
}
