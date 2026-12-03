import { PAYMENT_METHODS, STORE, TIME_SLOTS, formatUGX } from "./store";

type SharedOrder = {
  order_ref: string;
  customer_name: string;
  customer_phone: string;
  fulfillment_type: string;
  delivery_address: string | null;
  delivery_note?: string | null;
  time_slot: string;
  payment_method: string;
  payment_status: string;
  subtotal: number;
  delivery_fee: number;
  express_fee: number;
  total: number;
  order_items: { title: string; unit: string; quantity: number; line_total: number }[];
};

export function orderWhatsAppUrl(order: SharedOrder): string {
  const pickup = order.fulfillment_type === "pickup";
  const slot = TIME_SLOTS.find((s) => s.id === order.time_slot)?.label ?? order.time_slot;
  const payment = PAYMENT_METHODS.find((p) => p.id === order.payment_method)?.label ?? order.payment_method;
  const message = [
    `${STORE.name} — Order ${order.order_ref}`,
    `Customer: ${order.customer_name}`,
    `Phone: ${order.customer_phone}`,
    pickup ? `Pickup: ${STORE.address}` : `Delivery: ${order.delivery_address ?? ""}`,
    `Time: ${slot}`,
    ...(order.delivery_note?.trim() ? [`Note: ${order.delivery_note.trim()}`] : []),
    "",
    "Items:",
    ...order.order_items.map((item) => `${item.quantity} × ${item.title} (${item.unit}) — ${formatUGX(item.line_total)}`),
    "",
    `Subtotal: ${formatUGX(order.subtotal)}`,
    `${pickup ? "Pickup fee" : "Delivery fee"}: ${formatUGX(order.delivery_fee)}`,
    ...(order.express_fee > 0 ? [`Express rush: ${formatUGX(order.express_fee)}`] : []),
    `Total: ${formatUGX(order.total)}`,
    `Payment: ${payment}`,
    `Payment status: ${order.payment_status === "pay_on_receipt" ? "Pay on receipt" : order.payment_status}`,
  ].join("\n");
  return `${STORE.whatsappHref}?text=${encodeURIComponent(message)}`;
}