import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData, type ApiAddress } from "@/lib/api/server";

type RouteContext = { params: Promise<{ addressId: string }> };

export async function POST(_request: Request, context: RouteContext) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return NextResponse.json({ success: false, message: "سجّل الدخول لتغيير العنوان الافتراضي." }, { status: 401 });

  const { addressId } = await context.params;
  if (!/^\d+$/.test(addressId)) {
    return NextResponse.json({ success: false, message: "رقم العنوان غير صالح." }, { status: 400 });
  }

  const result = await postApiData<ApiAddress[]>(`addresses/${addressId}/default`, {}, token);
  if (!result.success) {
    return NextResponse.json(
      { success: false, message: result.message || "تعذر تعيين العنوان الافتراضي.", errors: result.errors },
      { status: result.status >= 400 ? result.status : 400 },
    );
  }
  return NextResponse.json({ success: true, message: result.message || "تم تعيين العنوان الافتراضي." });
}
