import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteApiData, patchApiData, withCartImages, type ApiCart } from "@/lib/api/server";

type RouteContext = { params: Promise<{ cartId: string }> };

async function getCartItemPath(context: RouteContext) {
  const { cartId } = await context.params;
  return /^\d+$/.test(cartId) ? `cart/items/${cartId}` : null;
}

export async function PATCH(request: Request, context: RouteContext) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لتحديث السلة." }, { status: 401 });
  const path = await getCartItemPath(context);
  if (!path) return NextResponse.json({ success: false, message: "عنصر السلة غير صالح." }, { status: 400 });

  let payload: { qty?: number; coupon_code?: string | null };
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body as { qty?: number; coupon_code?: string | null };
  } catch {
    return NextResponse.json({ success: false, message: "بيانات الكمية غير صالحة." }, { status: 400 });
  }
  const qty = Number(payload.qty);
  if (!Number.isInteger(qty) || qty < 1) return NextResponse.json({ success: false, message: "أدخل كمية صحيحة." }, { status: 400 });

  const result = await patchApiData<ApiCart>(path, { qty, coupon_code: payload.coupon_code?.trim() || null }, token);
  if (!result.success || !result.data) {
    return NextResponse.json({ success: false, message: result.message || "تعذر تحديث كمية المنتج.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  }
  return NextResponse.json({ success: true, message: result.message, data: withCartImages(result.data) });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لحذف المنتج من السلة." }, { status: 401 });
  const path = await getCartItemPath(context);
  if (!path) return NextResponse.json({ success: false, message: "عنصر السلة غير صالح." }, { status: 400 });

  const result = await deleteApiData<ApiCart>(path, token);
  if (!result.success || !result.data) {
    return NextResponse.json({ success: false, message: result.message || "تعذر حذف المنتج.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  }
  return NextResponse.json({ success: true, message: result.message, data: withCartImages(result.data) });
}
