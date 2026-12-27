import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const value: unknown = await request.json();
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
    body = value as Record<string, unknown>;
  } catch { return NextResponse.json({ success: false, message: "بيانات الرسالة غير صالحة." }, { status: 400 }); }
  const text = (key: string) => typeof body[key] === "string" ? (body[key] as string).trim() : "";
  const name = text("name"), email = text("email"), subject = text("subject"), message = text("message");
  let phone = text("phone").replace(/[\s()+-]/g, "");
  if (/^05\d{8}$/.test(phone)) phone = `966${phone.slice(1)}`;
  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{7,15}$/.test(phone) || email.length > 254 || name.length > 255 || subject.length > 255 || message.length > 10000) {
    return NextResponse.json({ success: false, message: "راجع الاسم والبريد والهاتف وموضوع الرسالة ونصها." }, { status: 400 });
  }
  const result = await postApiData<null>("contact-us", { name, email, phone, subject, message });
  return NextResponse.json({ success: result.success, message: result.message || (result.success ? "تم إرسال رسالتك بنجاح." : "تعذر إرسال الرسالة."), ...(result.errors ? { errors: result.errors } : {}) }, { status: result.success ? 200 : result.status >= 400 ? result.status : 502 });
}
