import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getWishlist } from "@/lib/api/server";

export async function GET() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false }, { status: 401 });
  const products = await getWishlist(token);
  if (!products) return NextResponse.json({ success: false, message: "تعذر تحميل المفضلة." }, { status: 502 });
  return NextResponse.json({ success: true, ids: products.map(product => product.id) });
}
