const statuses: Record<string, { style: string; image: string; icon: string }> = {
  new: { style: "new", image: "new", icon: "fa-box" },
  preparing: { style: "processing", image: "preparing", icon: "fa-bag-shopping" },
  shipped: { style: "shipped", image: "shipped", icon: "fa-truck" },
  delivered: { style: "delivered", image: "completed", icon: "fa-house" },
  cancelled: { style: "cancelled", image: "cancelled", icon: "fa-xmark" },
};

export function orderStatus(status: string) {
  return statuses[status] || { style: "new", image: "new", icon: "fa-box" };
}
