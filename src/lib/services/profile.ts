import type { ApiAddress, ApiAddressOption, ApiUserProfile } from "@/lib/api/types";
import { requestJson } from "./request";

export const updateProfile = (name: string, phone: string) =>
  requestJson<ApiUserProfile>("/api/profile", { method: "PATCH", body: { name, phone }, fallback: "تعذر حفظ بياناتك." });

export const changePassword = (old_password: string, password: string, password_confirmation: string) =>
  requestJson("/api/profile/password", { method: "POST", body: { old_password, password, password_confirmation }, fallback: "تعذر تغيير كلمة المرور." });

export const changeEmail = {
  send: (email: string) => requestJson("/api/profile/email", { method: "POST", body: { action: "send", email }, fallback: "تعذر إرسال الرمز." }),
  verify: (email: string, code: string) => requestJson("/api/profile/email", { method: "POST", body: { action: "verify", email, code }, fallback: "تعذر تأكيد البريد." }),
};

export type AddressValues = {
  label: string;
  city_id: number;
  area_id: number;
  address: string;
  use_account_phone: boolean;
  recipient_phone?: string;
  is_default: boolean;
};

export const loadAreas = (cityId: number, signal?: AbortSignal) =>
  requestJson<ApiAddressOption[]>(`/api/profile/areas?city_id=${cityId}`, { signal, fallback: "تعذر تحميل الأحياء." }).then((reply) => reply.data);

export const saveAddress = (values: AddressValues, id?: number) =>
  requestJson<ApiAddress>(id ? `/api/profile/addresses/${id}` : "/api/profile/addresses", { method: id ? "PATCH" : "POST", body: values, fallback: "تعذر حفظ العنوان." });

export const deleteAddress = (id: number) =>
  requestJson(`/api/profile/addresses/${id}`, { method: "DELETE", fallback: "تعذر حذف العنوان." });

export const setDefaultAddress = (id: number) =>
  requestJson(`/api/profile/addresses/${id}/default`, { method: "POST", fallback: "تعذر تعيين العنوان الافتراضي." });
