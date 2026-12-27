import { productImageUrl, type ApiPageItem } from "@/lib/api/server";

const paths: Record<string, string> = {
  "shield-check": "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z",
  package: "M12 22l9-5V7l-9-5-9 5v10l9 5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5",
  truck: "M2 5h13v12H2z M15 9h4l3 4v4h-7 M6 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0 M16 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
  "credit-card": "M3 5h18v14H3z M3 10h18 M7 15h4",
  leaf: "M20 3c-9 0-16 3-16 12 0 3 2 5 5 5 8 0 11-8 11-17z M3 22l12-12",
  users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 4a4 4 0 0 1 0 8 M20 21v-2a4 4 0 0 0-3-4",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12 M8 14l-2 8 6-3 6 3-2-8",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
};
const aliases: Record<string, string> = { box: "package", "box-open": "package", cube: "package", "package-check": "package", "credit-card-2": "credit-card", wallet: "credit-card", "bank-card": "credit-card", "badge-check": "shield-check", medal: "award", sprout: "leaf", "shopping-bag": "package" };

export default function FeatureIcon({ item, index }: { item: ApiPageItem; index: number }) {
  const image = productImageUrl(item.image) || (/^(https?:|\/)/i.test(item.icon || "") ? productImageUrl(item.icon) : null);
  if (image) return <img src={image} className="icon" alt=""/>;
  const name = (item.icon || "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/\bfa-(light|solid|regular|brands)\b/g, "").replace(/\bfa-/g, "").trim();
  const path = paths[aliases[name] || name];
  if (path) return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>;
  return <img src={`/images/icons/features-${index % 4 + 1}.svg`} className="icon" alt=""/>;
}
