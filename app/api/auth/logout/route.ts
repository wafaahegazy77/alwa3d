import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { postApiData } from "@/lib/api/server";

export async function POST() {
  const token = (await cookies()).get("alwaad_access_token")?.value;
  const result = token ? await postApiData<null>("auth/logout", undefined, token) : null;
  const response = NextResponse.json({ success: true, revoked: !token || result?.success === true });
  response.cookies.set("alwaad_access_token", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  response.cookies.set("alwaad_checkout_token", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
