import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkoutPaymentUrl, postApiData, type ApiCheckoutResult } from "@/lib/api/server";

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لإتمام الطلب." }, { status: 401 });

  let payload: { address_id?: number; payment_method_id?: number; coupon_code?: string; note?: string; idempotency_key?: string };
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body as typeof payload;
  } catch {
    return NextResponse.json({ success: false, message: "بيانات الطلب غير صالحة." }, { status: 400 });
  }
  const addressId = Number(payload.address_id);
  const paymentId = Number(payload.payment_method_id);
  const key = typeof payload.idempotency_key === "string" ? payload.idempotency_key : "";
  if (!Number.isInteger(addressId) || addressId < 1 || !Number.isInteger(paymentId) || paymentId < 1 || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(key)) {
    return NextResponse.json({ success: false, message: "اختر عنوانًا وطريقة دفع صحيحة." }, { status: 400 });
  }

  const siteOrigin = process.env.ALWAAD_SITE_URL || new URL(request.url).origin;
  const returnUrl = new URL("/order-confirmed", siteOrigin).toString();
  const result = await postApiData<ApiCheckoutResult>("checkout", {
    address_id: addressId,
    payment_method_id: paymentId,
    coupon_code: typeof payload.coupon_code === "string" ? payload.coupon_code.trim() || null : null,
    note: typeof payload.note === "string" ? payload.note.trim() || null : null,
    return_url: returnUrl,
  }, token, key);
  if (!result.success) {
    return NextResponse.json({ success: false, message: result.message || "تعذر إتمام الطلب.", errors: result.errors }, { status: result.status >= 400 ? result.status : 400 });
  }

  const payment = result.data;
  if (payment?.type === "payment" && payment.token && payment.payment_url) {
    const url = checkoutPaymentUrl(payment.payment_url);
    if (url) {
      const response = NextResponse.json({ success: true, redirect: url });
      response.cookies.set("alwaad_checkout_token", payment.token, {
        httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60,
      });
      return response;
    }
  }
  if (payment?.order?.id) return NextResponse.json({ success: true, redirect: `/order-confirmed?order=${payment.order.id}` });
  return NextResponse.json({ success: false, message: "استلم الخادم الطلب لكن تعذر تحديد رابط الدفع. راجع طلباتك قبل المحاولة مجددًا." }, { status: 502 });
}
