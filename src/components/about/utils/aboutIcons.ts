const icons: Record<string, string> = {
  Users: "fa-users", Package: "fa-box", Sprout: "fa-seedling",
  MapPin: "fa-location-dot", Search: "fa-magnifying-glass",
  Filter: "fa-filter", Truck: "fa-truck",
};

export const aboutIcon = (name?: string | null) => `fa-light ${icons[name || ""] || "fa-leaf"}`;
