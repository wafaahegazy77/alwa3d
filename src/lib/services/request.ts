import { apiErrorMessage } from "@/lib/utils/api-errors.mjs";

export type ApiReply<T> = { success: boolean; message?: string | null; data: T };

export class RequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

/** Browser-side call to this site's own route handlers. Throws a message that is safe to show. */
export async function requestJson<T = unknown, R = ApiReply<T>>(
  url: string,
  { method = "GET", body, signal, fallback = "تعذر إكمال الطلب. حاول مرة أخرى." }: { method?: string; body?: unknown; signal?: AbortSignal; fallback?: string } = {},
): Promise<R> {
  let response: Response;
  try {
    response = await fetch(url, {
      method, signal, cache: "no-store",
      ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new RequestError("تعذر الاتصال. تأكد من الإنترنت وحاول مرة أخرى.", 0);
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) throw new RequestError(apiErrorMessage(result, fallback), response.status);
  return result as R;
}

export const errorText = (error: unknown, fallback: string) => error instanceof Error && error.message ? error.message : fallback;

/** Sends a signed-out visitor to login, then back to where they were. */
export function goToLogin(next = window.location.pathname + window.location.search) {
  window.location.assign(`/auth?next=${encodeURIComponent(next)}`);
}
