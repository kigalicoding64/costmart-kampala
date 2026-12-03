import { describe, expect, it } from "vitest";
import { orderWhatsAppUrl } from "./order-whatsapp";

const order = {
  order_ref: "CM-2026-12345", customer_name: "Checkout Test", customer_phone: "+256772123456",
  fulfillment_type: "delivery", delivery_address: "Kololo, Plot 12, Landmark: Blue gate",
  delivery_note: "Call at the gate", time_slot: "morning", payment_method: "cash", payment_status: "pay_on_receipt",
  subtotal: 20000, delivery_fee: 6500, express_fee: 0, total: 26500,
  order_items: [{ title: "Bread & butter", unit: "2 pack", quantity: 2, line_total: 20000 }],
};

describe("manual WhatsApp order sharing", () => {
  it("addresses the official CostMart WhatsApp number", () => {
    const url = new URL(orderWhatsAppUrl(order));
    expect(url.origin + url.pathname).toBe("https://wa.me/256772976628");
  });
  it("includes the receipt reference, contact, delivery details and complete item totals", () => {
    const text = new URL(orderWhatsAppUrl(order)).searchParams.get("text");
    for (const value of ["CM-2026-12345", "Checkout Test", "+256772123456", "Kololo, Plot 12, Landmark: Blue gate", "Morning (8:00 AM – 11:00 AM)", "2 × Bread & butter (2 pack) — UGX 20,000", "Delivery fee: UGX 6,500", "Total: UGX 26,500", "Note: Call at the gate", "Payment status: Pay on receipt"]) {
      expect(text).toContain(value);
    }
  });
  it("uses the store address for pickup and excludes stale delivery details", () => {
    const text = new URL(orderWhatsAppUrl({ ...order, fulfillment_type: "pickup", delivery_fee: 0, total: 20000 })).searchParams.get("text");
    expect(text).toContain("Pickup: Opposite Gaddafi National Mosque, Old Kampala, Uganda");
    expect(text).not.toContain("Kololo");
  });
  it("includes the express surcharge when present", () => {
    const text = new URL(orderWhatsAppUrl({ ...order, express_fee: 5000, total: 31500 })).searchParams.get("text");
    expect(text).toContain("Express rush: UGX 5,000");
    expect(text).toContain("Total: UGX 31,500");
  });
});