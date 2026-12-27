import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

export async function POST(request: Request) {
  let email = "";
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || !("email" in body) || typeof body.email !== "string") throw new Error();
    email = body.email.trim();
  } catch { return NextResponse.json({ success: false, message: "أدخل بريدًا إلكترونيًا صحيحًا." }, { status: 400 }); }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ success: false, message: "أدخل بريدًا إلكترونيًا صحيحًا." }, { status: 400 });
  }
  const result = await postApiData<null>("newsletter/subscribe", { email });
  return NextResponse.json({ success: result.success, message: result.message || (result.success ? "تم الاشتراك في النشرة البريدية." : "تعذر الاشتراك في النشرة."), ...(result.errors ? { errors: result.errors } : {}) }, { status: result.success ? 200 : result.status >= 400 ? result.status : 502 });
}
