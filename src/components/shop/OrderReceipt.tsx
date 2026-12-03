import { CheckCircle2, Circle, MessageCircle } from "lucide-react";
import { ShopImage } from "@/components/shop/ShopImage";
import { Button } from "@/components/ui/button";
import { orderWhatsAppUrl } from "@/lib/order-whatsapp";
import { PAYMENT_METHODS, STORE, TIME_SLOTS, formatUGX } from "@/lib/store";

type Item = { title: string; unit: string; image_url: string | null; unit_price: number; quantity: number; line_total: number };
export type OrderView = {
  order_ref: string; customer_name: string; customer_phone: string; created_at: string;
  fulfillment_type: string; delivery_address: string | null; distance_tier: string | null; time_slot: string;
  delivery_note?: string | null;
  payment_method: string; payment_status: string; status: string;
  subtotal: number; delivery_fee: number; express_fee: number; total: number; order_items: Item[];
};

const STAGES = ["Order confirmed", "Packing your bags", "Out for delivery", "Delivered"];

export function OrderReceipt({ order }: { order: OrderView }) {
  const pickup = order.fulfillment_type === "pickup";
  const stages = pickup ? ["Order confirmed", "Packing your bags", "Ready for pickup", "Collected"] : STAGES;
  const slot = TIME_SLOTS.find((s) => s.id === order.time_slot)?.label ?? order.time_slot;
  const pay = PAYMENT_METHODS.find((p) => p.id === order.payment_method)?.label ?? order.payment_method;
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs text-muted-foreground">Order number</p>
          <p className="text-xl font-extrabold">{order.order_ref}</p>
          <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleString("en-UG")}</p>
        </div>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
          {order.payment_status === "paid" ? "Paid" : "Pay on receipt"}
        </span>
      </div>
      <ol className="my-5 grid grid-cols-4 gap-1">
        {stages.map((s, i) => (
          <li key={s} className="flex flex-col items-center gap-1 text-center text-[11px] font-medium">
            {i === 0 ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <Circle className="h-5 w-5 text-border" />}
            <span className={i === 0 ? "text-foreground" : "text-muted-foreground"}>{s}</span>
          </li>
        ))}
      </ol>
      <dl className="grid gap-3 rounded-xl bg-muted p-4 text-sm sm:grid-cols-2">
        <div><dt className="text-xs text-muted-foreground">Customer</dt><dd className="font-semibold">{order.customer_name} · {order.customer_phone}</dd></div>
        <div><dt className="text-xs text-muted-foreground">{pickup ? "Pickup at" : "Deliver to"}</dt><dd className="font-semibold">{pickup ? `CostMart, ${STORE.shortAddress}` : `${order.delivery_address} (${order.distance_tier})`}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Time slot</dt><dd className="font-semibold">{slot}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Payment</dt><dd className="font-semibold">{pay}</dd></div>
      </dl>
      <ul className="mt-4 divide-y divide-border">
        {order.order_items.map((it, i) => (
          <li key={i} className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
            <ShopImage src={it.image_url ?? undefined} alt="" width={40} height={40} className="h-10 w-10 rounded-md object-cover" />
            <span className="min-w-0 truncate">{it.quantity} × {it.title} <span className="text-muted-foreground">({it.unit})</span></span>
            <span className="font-semibold">{formatUGX(it.line_total)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 space-y-1 border-t border-border pt-3 text-sm">
        <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatUGX(order.subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{order.delivery_fee === 0 ? "FREE" : formatUGX(order.delivery_fee)}</span></div>
        {order.express_fee > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Express rush</span><span>{formatUGX(order.express_fee)}</span></div>}
        <div className="flex justify-between text-lg font-extrabold"><span>Total</span><span>{formatUGX(order.total)}</span></div>
      </div>
      <Button asChild className="mt-5 h-auto min-h-11 w-full whitespace-normal py-3 text-center">
        <a href={orderWhatsAppUrl(order)} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" />Send order to CostMart WhatsApp
        </a>
      </Button>
    </div>
  );
}
