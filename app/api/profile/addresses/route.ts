import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAddresses, postApiData, type ApiAddress } from "@/lib/api/server";

type AddressPayload = {
  label?: string;
  city_id?: number;
  area_id?: number;
  address?: string;
  use_account_phone?: boolean;
  recipient_phone?: string;
  is_default?: boolean;
};

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json({ success: false, message, ...(errors !== undefined ? { errors } : {}) }, { status });
}

export async function GET() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لعرض عناوينك.", 401);

  const data = await getAddresses(token);
  if (!data) return invalid("تعذر تحميل عناوينك. حاول مرة أخرى.", 502);
  return NextResponse.json({ success: true, data });
}

export async function POST(request: Request) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لإضافة عنوان.", 401);

  let payload: AddressPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) return invalid("البيانات المرسلة غير صالحة.");
    payload = body as AddressPayload;
  } catch {
    return invalid("البيانات المرسلة غير صالحة.");
  }

  const label = typeof payload.label === "string" ? payload.label.trim() : "";
  const address = typeof payload.address === "string" ? payload.address.trim() : "";
  const cityId = Number(payload.city_id);
  const areaId = Number(payload.area_id);
  if (!label || !address || !Number.isInteger(cityId) || cityId < 1 || !Number.isInteger(areaId) || areaId < 1) {
    return invalid("أكمل اسم العنوان والمدينة والحي والعنوان التفصيلي.");
  }
  if (payload.use_account_phone === false && !payload.recipient_phone?.trim()) {
    return invalid("أدخل رقم جوال المستلم.");
  }

  const result = await postApiData<ApiAddress>("addresses", {
    label,
    city_id: cityId,
    area_id: areaId,
    address,
    use_account_phone: payload.use_account_phone !== false,
    ...(payload.use_account_phone === false ? { recipient_phone: payload.recipient_phone?.trim() } : {}),
    is_default: payload.is_default === true,
  }, token);
  if (!result.success || !result.data) {
    return invalid(result.message || "تعذر حفظ العنوان.", result.status >= 400 ? result.status : 400, result.errors);
  }
  return NextResponse.json({ success: true, message: result.message, data: result.data });
}
