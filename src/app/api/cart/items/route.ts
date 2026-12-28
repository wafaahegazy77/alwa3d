import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, withCartImages, type ApiCart } from "@/lib/api/server";

type AddCartItemPayload = { product_id?: number; package_id?: number; qty?: number; coupon_code?: string | null };

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لإضافة المنتج إلى السلة." }, { status: 401 });

  let payload: AddCartItemPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body as AddCartItemPayload;
  } catch {
    return NextResponse.json({ success: false, message: "بيانات المنتج غير صالحة." }, { status: 400 });
  }

  const productId = Number(payload.product_id);
  const packageId = Number(payload.package_id);
  const qty = Number(payload.qty ?? 1);
  if (!Number.isInteger(productId) || productId < 1 || !Number.isInteger(packageId) || packageId < 1 || !Number.isInteger(qty) || qty < 1) {
    return NextResponse.json({ success: false, message: "اختر المنتج والعبوة والكمية بشكل صحيح." }, { status: 400 });
  }

  const result = await postApiData<ApiCart>("cart/items", {
    product_id: productId,
    package_id: packageId,
    qty,
    coupon_code: payload.coupon_code?.trim() || null,
  }, token);
  if (!result.success || !result.data) {
    return NextResponse.json({ success: false, message: result.message || "تعذر إضافة المنتج إلى السلة.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  }
  return NextResponse.json({ success: true, message: result.message, data: withCartImages(result.data) });
}
