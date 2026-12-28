import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getWishlistResult } from "@/lib/api/server";

export async function GET() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false }, { status: 401 });
  const result = await getWishlistResult(token);
  if (!result.success || !result.data) {
    return NextResponse.json({ success: false, message: result.message || "تعذر تحميل المفضلة." }, { status: result.status >= 400 ? result.status : 502 });
  }
  return NextResponse.json({ success: true, ids: result.data.map(product => product.id) });
}
