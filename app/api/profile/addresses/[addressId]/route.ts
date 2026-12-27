import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { deleteApiData, patchApiData, type ApiAddress } from "@/lib/api/server";

type AddressPayload = {
  label?: string;
  city_id?: number;
  area_id?: number;
  address?: string;
  use_account_phone?: boolean;
  recipient_phone?: string;
  is_default?: boolean;
};

type RouteContext = { params: Promise<{ addressId: string }> };

function invalid(message: string, status = 400, errors?: unknown) {
  return NextResponse.json({ success: false, message, ...(errors !== undefined ? { errors } : {}) }, { status });
}

async function addressPath(context: RouteContext) {
  const { addressId } = await context.params;
  return /^\d+$/.test(addressId) ? `addresses/${addressId}` : null;
}

export async function PATCH(request: Request, context: RouteContext) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لتعديل العنوان.", 401);
  const path = await addressPath(context);
  if (!path) return invalid("رقم العنوان غير صالح.");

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

  const result = await patchApiData<ApiAddress>(path, {
    label,
    city_id: cityId,
    area_id: areaId,
    address,
    use_account_phone: payload.use_account_phone !== false,
    ...(payload.use_account_phone === false ? { recipient_phone: payload.recipient_phone?.trim() } : {}),
    is_default: payload.is_default === true,
  }, token);
  if (!result.success || !result.data) {
    return invalid(result.message || "تعذر تحديث العنوان.", result.status >= 400 ? result.status : 400, result.errors);
  }
  return NextResponse.json({ success: true, message: result.message, data: result.data });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  if (!token) return invalid("سجّل الدخول لحذف العنوان.", 401);
  const path = await addressPath(context);
  if (!path) return invalid("رقم العنوان غير صالح.");

  const result = await deleteApiData<null>(path, token);
  if (!result.success) {
    return invalid(result.message || "تعذر حذف العنوان.", result.status >= 400 ? result.status : 400, result.errors);
  }
  return NextResponse.json({ success: true, message: result.message || "تم حذف العنوان." });
}
