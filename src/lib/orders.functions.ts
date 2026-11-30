import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { computeTotals, DISTANCE_TIERS } from "./store";
import { CustomerError } from "./customer-errors";

const orderSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().regex(/^\+256\d{9}$/, "Use a Ugandan number: +256 followed by 9 digits"),
    email: z.string().trim().email().max(120).or(z.literal("")),
    note: z.string().trim().max(500),
    fulfillment: z.enum(["delivery", "pickup"]),
    address: z.string().trim().max(200),
    tier: z.enum(["0-3", "3-7", "7-12", "12+"]).optional(),
    slot: z.enum(["morning", "midday", "afternoon", "evening", "express"]),
    payment: z.enum(["mtn", "airtel", "cash"]),
    items: z.array(z.object({ productId: z.string().uuid(), quantity: z.number().int().min(1).max(99) })).min(1).max(100),
  })
  .refine((d) => d.fulfillment === "pickup" || (d.address.length >= 3 && !!d.tier), {
    message: "Delivery address and area are required",
  });

export type OrderInput = z.infer<typeof orderSchema>;

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((d) => orderSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ids = data.items.map((i) => i.productId);
    const { data: prods, error } = await supabaseAdmin
      .from("products")
      .select("id,title,unit,price_ugx,stock,images")
      .in("id", ids);
    if (error || !prods) throw new Error("Could not check prices, please try again");

    const lines = data.items.map((i) => {
      const p = prods.find((x) => x.id === i.productId);
      if (!p) throw new CustomerError("An item in your basket is no longer available");
      if (p.stock < i.quantity) throw new CustomerError(`${p.title} (${p.unit}) has only ${p.stock} left`);
      return { p, qty: i.quantity, total: p.price_ugx * i.quantity };
    });
    const subtotal = lines.reduce((s, l) => s + l.total, 0);
    const totals = computeTotals({ subtotal, fulfillment: data.fulfillment, tier: data.tier, slot: data.slot });

    const bytes = crypto.getRandomValues(new Uint32Array(1));
    const ref = `CM-${new Date().getFullYear()}-${String(10000 + ((bytes[0] ?? 0) % 90000))}`;
    const tierLabel = DISTANCE_TIERS.find((t) => t.id === data.tier)?.label ?? null;

    const { data: order, error: oErr } = await supabaseAdmin
      .from("orders")
      .insert({
        order_ref: ref,
        customer_name: data.name,
        customer_phone: data.phone,
        customer_email: data.email || null,
        delivery_note: data.note || null,
        fulfillment_type: data.fulfillment,
        delivery_address: data.fulfillment === "delivery" ? data.address : null,
        distance_tier: data.fulfillment === "delivery" ? tierLabel : null,
        time_slot: data.slot,
        payment_method: data.payment,
        // Mock payment: mobile money prompts are simulated as approved instantly.
        payment_status: data.payment === "cash" ? "pay_on_receipt" : "paid",
        status: "confirmed",
        subtotal: totals.subtotal,
        delivery_fee: totals.deliveryFee,
        express_fee: totals.expressFee,
        total: totals.total,
      })
      .select("id,order_ref")
      .single();
    if (oErr || !order) throw new Error("Could not place your order, please try again");

    const { error: iErr } = await supabaseAdmin.from("order_items").insert(
      lines.map((l) => ({
        order_id: order.id,
        product_id: l.p.id,
        title: l.p.title,
        unit: l.p.unit,
        image_url: l.p.images[0] ?? null,
        unit_price: l.p.price_ugx,
        quantity: l.qty,
        line_total: l.total,
      })),
    );
    if (iErr) throw new Error("Could not save your order items");
    for (const l of lines) {
      await supabaseAdmin.from("products").update({ stock: l.p.stock - l.qty }).eq("id", l.p.id);
    }
    return { orderRef: order.order_ref };
  });

// Order refs act as the lookup key; customers keep their refs on this device.
export const getOrdersByRefs = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ refs: z.array(z.string().regex(/^CM-\d{4}-\d{5}$/)).max(50) }).parse(d))
  .handler(async ({ data }) => {
    if (data.refs.length === 0) return [];
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: orders, error } = await supabaseAdmin
      .from("orders")
      .select("*, order_items(product_id,title,unit,image_url,unit_price,quantity,line_total)")
      .in("order_ref", data.refs)
      .order("created_at", { ascending: false });
    if (error) throw new Error("Could not load your orders");
    return orders ?? [];
  });
