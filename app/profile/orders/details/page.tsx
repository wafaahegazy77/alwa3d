import { redirect } from "next/navigation";

export default async function LegacyOrderDetails({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const id = (await searchParams).order;
  redirect(id && /^\d+$/.test(id) ? `/profile/orders/${id}` : "/profile/orders");
}
