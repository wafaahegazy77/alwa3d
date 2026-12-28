/** @typedef {{ style: string, image: string, icon: string }} OrderStatusView */

/** @type {Record<string, OrderStatusView>} */
const statuses = {
  new: { style: "new", image: "new", icon: "fa-box" },
  preparing: { style: "processing", image: "preparing", icon: "fa-bag-shopping" },
  shipped: { style: "shipped", image: "shipped", icon: "fa-truck" },
  delivered: { style: "delivered", image: "completed", icon: "fa-house" },
  cancelled: { style: "cancelled", image: "cancelled", icon: "fa-xmark" },
};

/** How a status looks. An unknown status falls back to "new". @param {string} status */
export const orderStatus = (status) => (Object.hasOwn(statuses, status) ? statuses[status] : statuses.new);

/** Cancellation reasons accepted by POST orders/{orderId}/cancel. */
export const cancelReasons = [
  { value: "changed_mind", label: "غيّرت رأيي" },
  { value: "ordered_by_mistake", label: "تم الطلب بالخطأ" },
  { value: "edit_items_or_address", label: "أرغب في تعديل المنتجات أو العنوان" },
  { value: "delivery_time", label: "مدة التوصيل لا تناسبني" },
  { value: "other", label: "سبب آخر" },
];
