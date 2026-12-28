import type { ReactNode } from "react";
import ProfileLayout from "@/components/profile/layout/ProfileLayout/ProfileLayout";
import { getMyProfile } from "@/lib/api/server";
import { requireSession } from "@/lib/session";

export default async function OrdersLayout({ children }: { children: ReactNode }) {
  const token = await requireSession("/profile/orders");
  return <ProfileLayout active="orders" profile={await getMyProfile(token)}>{children}</ProfileLayout>;
}
