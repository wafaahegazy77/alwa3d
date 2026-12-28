import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getProductReviews, postApiData, type ApiProductReview } from "@/lib/api/server";

type Context = { params: Promise<{ id: string }> };
function validId(id: string) { return /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0; }
function fail(message: string, status = 400, errors?: unknown) {
  return NextResponse.json({ success: false, message, ...(errors ? { errors } : {}) }, { status });
}

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  const page = Number(new URL(request.url).searchParams.get("page") || 1);
  if (!validId(id) || !Number.isSafeInteger(page) || page < 1 || page > 100000) return fail("طلب غير صالح.");
  const data = await getProductReviews(Number(id), page);
  if (!data) return fail("تعذر تحميل التقييمات.", 502);
  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request, { params }: Context) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return fail("سجّل الدخول لإرسال تقييم.", 401);
  const { id } = await params;
  if (!validId(id)) return fail("المنتج غير صالح.");
  let payload: { rating?: unknown; comment?: unknown; idempotency_key?: unknown };
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    payload = body;
  } catch { return fail("بيانات التقييم غير صالحة."); }
  const rating = Number(payload.rating);
  const comment = typeof payload.comment === "string" ? payload.comment.trim() : "";
  const key = typeof payload.idempotency_key === "string" ? payload.idempotency_key : "";
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || comment.length > 10000 || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(key)) {
    return fail("اختر تقييمًا من 1 إلى 5 وأدخل تعليقًا صالحًا.");
  }
  const result = await postApiData<ApiProductReview>(`products/${id}/reviews`, { rating, comment }, token, key);
  if (!result.success) return fail(result.message || "تعذر إرسال التقييم.", result.status >= 400 ? result.status : 502, result.errors);
  return NextResponse.json({ success: true, message: result.message, data: result.data });
}
