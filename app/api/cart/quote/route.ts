import { NextResponse } from "next/server";
import { quoteCart, productImageUrl } from "@/lib/api/server";

export async function POST(request: Request) {
  let payload: {
    items?: Array<{ product_id?: number; package_id?: number; qty?: number }>;
    coupon_code?: string | null;
  };
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body as typeof payload;
  } catch {
    return NextResponse.json({ success: false, message: "بيانات السلة غير صالحة." }, { status: 400 });
  }

  const items = payload.items;
  if (!Array.isArray(items) || items.some(item => !item || typeof item !== "object" ||
    !Number.isInteger(Number(item.product_id)) || Number(item.product_id) < 1 ||
    !Number.isInteger(Number(item.package_id)) || Number(item.package_id) < 1 ||
    !Number.isInteger(Number(item.qty)) || Number(item.qty) < 1
  )) {
    return NextResponse.json({ success: false, message: "لا توجد منتجات صالحة لحساب الخصم." }, { status: 400 });
  }

  const data = await quoteCart(items.map(item => ({
    product_id: Number(item.product_id),
    package_id: Number(item.package_id),
    qty: Number(item.qty),
  })), payload.coupon_code);
  if (!data) return NextResponse.json({ success: false, message: "تعذر التحقق من كود الخصم." }, { status: 502 });
  data.items = data.items.map(item => ({ ...item, image: { original: productImageUrl(item.image) } }));
  return NextResponse.json({ success: true, data });
}
