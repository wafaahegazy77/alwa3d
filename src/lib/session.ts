import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "alwaad_access_token";

export const getSessionToken = async () => (await cookies()).get(SESSION_COOKIE)?.value;

/** The visitor's token, or a redirect to login that comes back to `returnTo`. */
export async function requireSession(returnTo: string): Promise<string> {
  const token = await getSessionToken();
  if (!token) redirect(`/auth?next=${encodeURIComponent(returnTo)}`);
  return token;
}
