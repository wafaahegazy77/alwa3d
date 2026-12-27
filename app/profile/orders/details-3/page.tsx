import { redirect } from "next/navigation";

export default function LegacyOrderDetails() {
  redirect("/profile/orders");
}
