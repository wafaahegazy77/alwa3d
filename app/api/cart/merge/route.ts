import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, type ApiCart } from "@/lib/api/server";

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لدمج السلة." }, { status: 401 });
  let body: { items?: unknown; idempotency_key?: unknown };
  try { body = await request.json(); if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error(); }
  catch { return NextResponse.json({ success: false, message: "بيانات السلة غير صالحة." }, { status: 400 }); }
  const key = typeof body.idempotency_key === "string" ? body.idempotency_key : "";
  const items = body.items as Array<{ product_id: number; package_id: number; qty: number }>;
  if (!/^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(key) || !Array.isArray(items) || !items.length || items.length > 500 || items.some(item => !item || !Number.isSafeInteger(item.product_id) || item.product_id < 1 || !Number.isSafeInteger(item.package_id) || item.package_id < 1 || !Number.isSafeInteger(item.qty) || item.qty < 1 || item.qty > 99)) {
    return NextResponse.json({ success: false, message: "بيانات السلة غير صالحة." }, { status: 400 });
  }
  const result = await postApiData<ApiCart>("cart/merge", { items, coupon_code: null }, token, key);
  return NextResponse.json({ success: result.success, message: result.message || (result.success ? null : "تعذر دمج السلة."), skipped: (result.meta as { skipped?: unknown } | undefined)?.skipped }, { status: result.success ? 200 : result.status >= 400 ? result.status : 502 });
}
