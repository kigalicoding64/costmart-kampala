import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Smartphone, Store, Truck, Wallet } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { saveOrderRef, useCart } from "@/hooks/use-cart";
import { placeOrder } from "@/lib/orders.functions";
import { CUSTOMER_ERROR_MESSAGE } from "@/lib/customer-errors";
import { Button } from "@/components/ui/button";
import { KAMPALA_AREAS, areaTier } from "@/lib/shopping";
import { deliveryAddress, DELIVERY_ADDRESS_LIMIT } from "@/lib/delivery-address";
import {
  DISTANCE_TIERS, PAYMENT_METHODS, STORE, TIME_SLOTS, computeTotals, formatUGX,
  type DistanceTierId, type PaymentMethodId, type TimeSlotId,
} from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — CostMart Supermarket" },
      { name: "description", content: "Complete your CostMart order with delivery or free pickup." },
      { property: "og:title", content: "Checkout — CostMart Supermarket" },
      { property: "og:description", content: "Complete your CostMart order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-extrabold">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

const input = "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-hidden focus:border-primary focus:ring-2 focus:ring-ring/30";
const choice = (on: boolean) =>
  `flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 transition ${on ? "border-primary bg-accent" : "border-border hover:border-primary/50"}`;

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const place = useServerFn(placeOrder);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [otherArea, setOtherArea] = useState(false);
  const [tier, setTier] = useState<DistanceTierId>("0-3");
  const [slot, setSlot] = useState<TimeSlotId>("morning");
  const [payment, setPayment] = useState<PaymentMethodId>("mtn");

  const totals = computeTotals({ subtotal, fulfillment, tier, slot });
  const fullPhone = `+256${phone.replace(/\D/g, "").replace(/^0/, "")}`;
  const fullAddress = deliveryAddress(area, address, landmark);

  const mutation = useMutation({
    mutationFn: () =>
      place({
        data: {
          name, phone: fullPhone, email, note, fulfillment, address: fulfillment === "delivery" ? fullAddress : "",
          ...(fulfillment === "delivery" ? { tier } : {}),
          slot, payment,
          items: lines.map((l) => ({ productId: l.productId, quantity: l.quantity })),
        },
      }),
    onSuccess: ({ orderRef }) => {
      saveOrderRef(orderRef);
      clear();
      navigate({ to: "/order/$ref", params: { ref: orderRef } });
    },
    onError: () => toast.error(CUSTOMER_ERROR_MESSAGE),
  });

  if (lines.length === 0 && !mutation.isPending && !mutation.isSuccess) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold">Your basket is empty</h1>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground">Start shopping</Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\+256\d{9}$/.test(fullPhone)) {
      toast.error("Enter a valid Ugandan phone number, e.g. 772 123 456");
      return;
    }
    if (fulfillment === "delivery" && address.trim().length < 3) {
      toast.error("Please enter your delivery address");
      return;
    }
    if (fulfillment === "delivery" && (!area.trim() || (!otherArea && !areaTier(area)))) {
      toast.error("Select a listed neighbourhood or choose Other area");
      return;
    }
    if (fulfillment === "delivery" && fullAddress.length > DELIVERY_ADDRESS_LIMIT) {
      toast.error("Please shorten your address or landmark to fit within 200 characters together");
      return;
    }
    mutation.mutate();
  };

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-7xl gap-6 px-4 pt-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-4">
        <h1 className="text-2xl font-extrabold md:text-3xl">Checkout</h1>
        <Step n={1} title="Your details">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">Full Name
              <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className={`${input} mt-1`} placeholder="e.g. Nakato Sarah" />
            </label>
            <label className="text-sm font-medium">Phone Number
              <div className="mt-1 flex">
                <span className="flex items-center rounded-l-xl border border-r-0 border-input bg-muted px-3 text-sm font-semibold">+256</span>
                <input required inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${input} rounded-l-none`} placeholder="772 123 456" />
              </div>
            </label>
            <label className="text-sm font-medium">Email (optional)
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${input} mt-1`} placeholder="you@example.com" />
            </label>
            <label className="text-sm font-medium">Delivery Note (optional)
              <input value={note} onChange={(e) => setNote(e.target.value)} className={`${input} mt-1`} placeholder="e.g. Call when at the gate" />
            </label>
          </div>
        </Step>

        <Step n={2} title="Delivery or pickup">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={choice(fulfillment === "delivery")}>
              <input type="radio" name="fulfillment" className="mt-1 accent-primary" checked={fulfillment === "delivery"} onChange={() => setFulfillment("delivery")} />
              <span><span className="flex items-center gap-2 font-semibold"><Truck className="h-4 w-4" />Home / Office Delivery</span><span className="text-xs text-muted-foreground">Fee depends on distance</span></span>
            </label>
            <label className={choice(fulfillment === "pickup")}>
              <input type="radio" name="fulfillment" className="mt-1 accent-primary" checked={fulfillment === "pickup"} onChange={() => setFulfillment("pickup")} />
              <span><span className="flex items-center gap-2 font-semibold"><Store className="h-4 w-4" />Free In-Store Pickup</span><span className="text-xs text-muted-foreground">Ready in 30 mins, {STORE.shortAddress}</span></span>
            </label>
          </div>
          {fulfillment === "delivery" && (
            <div className="mt-4 space-y-3">
              <label className="block text-sm font-medium">Neighbourhood
                <input required={!otherArea} disabled={otherArea} list="kampala-neighbourhoods" value={otherArea ? "" : area} onChange={(e) => {
                  const nextArea = e.target.value;
                  setArea(nextArea);
                  const nextTier = areaTier(nextArea);
                  if (nextTier) setTier(nextTier);
                }} className={`${input} mt-1 disabled:opacity-50`} placeholder="Search your neighbourhood" autoComplete="off" />
                <datalist id="kampala-neighbourhoods">
                  {KAMPALA_AREAS.map((a) => <option key={a.name} value={a.name} />)}
                </datalist>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={otherArea} onChange={(e) => {
                  setOtherArea(e.target.checked);
                  setArea("");
                  setTier("0-3");
                }} className="accent-primary" />Other area
              </label>
              {otherArea && <label className="block text-sm font-medium">Your neighbourhood
                <input required value={area} onChange={(e) => setArea(e.target.value)} maxLength={60} className={`${input} mt-1`} placeholder="Neighbourhood name" />
              </label>}
              <label className="block text-sm font-medium">Street / plot / building
                <input required minLength={3} maxLength={150} value={address} onChange={(e) => setAddress(e.target.value)} className={`${input} mt-1`} placeholder="e.g. Plot 12, apartment 3" />
              </label>
              <label className="block text-sm font-medium">Nearest stage / landmark / gate colour (optional)
                <input value={landmark} onChange={(e) => setLandmark(e.target.value)} maxLength={120} className={`${input} mt-1`} placeholder="e.g. Near the boda stage, blue gate" />
              </label>
              <p className={`text-xs ${fullAddress.length > DELIVERY_ADDRESS_LIMIT ? "text-destructive" : "text-muted-foreground"}`} aria-live="polite">Address details: {fullAddress.length} / {DELIVERY_ADDRESS_LIMIT}</p>
              {!otherArea && areaTier(area) && <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-3 text-sm" aria-live="polite">
                <span>{area} · {DISTANCE_TIERS.find((t) => t.id === tier)?.label}</span>
                <span className="font-semibold">Delivery: {totals.deliveryFee === 0 ? "FREE" : formatUGX(totals.deliveryFee)}</span>
              </div>}
              {otherArea && <><p className="text-sm font-medium">Distance from CostMart</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {DISTANCE_TIERS.map((t) => (
                  <label key={t.id} className={choice(tier === t.id)}>
                    <input type="radio" name="tier" className="mt-1 accent-primary" checked={tier === t.id} onChange={() => setTier(t.id)} />
                    <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm font-semibold"><span>{t.label}</span><span>{formatUGX(t.fee)}</span></span><span className="text-xs text-muted-foreground">{t.areas}</span></span>
                  </label>
                ))}
              </div></>}
            </div>
          )}
        </Step>

        <Step n={3} title={fulfillment === "pickup" ? "Pickup time" : "Delivery time slot"}>
          <div className="grid gap-2 sm:grid-cols-2">
            {TIME_SLOTS.filter((s) => fulfillment === "delivery" || s.id !== "express").map((s) => (
              <label key={s.id} className={choice(slot === s.id)}>
                <input type="radio" name="slot" className="mt-1 accent-primary" checked={slot === s.id} onChange={() => setSlot(s.id)} />
                <span className="text-sm font-semibold">{s.label}</span>
              </label>
            ))}
          </div>
        </Step>

        <Step n={4} title="Payment">
          <div className="grid gap-2">
            {PAYMENT_METHODS.map((m) => (
              <label key={m.id} className={choice(payment === m.id)}>
                <input type="radio" name="payment" className="mt-1 accent-primary" checked={payment === m.id} onChange={() => setPayment(m.id)} />
                <span><span className="flex items-center gap-2 text-sm font-semibold">{m.id === "cash" ? <Wallet className="h-4 w-4" /> : <Smartphone className="h-4 w-4" />}{m.label}</span><span className="text-xs text-muted-foreground">{m.hint}</span></span>
              </label>
            ))}
          </div>
          {payment !== "cash" && (
            <p className="mt-3 rounded-xl bg-muted p-3 text-xs text-muted-foreground">Test mode: the mobile money prompt is simulated and approved instantly so you can try a full checkout.</p>
          )}
        </Step>
      </div>

      <aside className="lg:sticky lg:top-16 lg:self-start">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
          <h2 className="mb-3 text-lg font-extrabold">Order summary</h2>
          <ul className="max-h-64 space-y-2 overflow-y-auto">
            {lines.map((l) => (
              <li key={l.productId} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm">
                <span className="truncate">{l.quantity} × {l.title} <span className="text-muted-foreground">({l.unit})</span></span>
                <span className="font-semibold">{formatUGX(l.price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
            <Row label="Subtotal" value={formatUGX(totals.subtotal)} />
            <Row label={fulfillment === "pickup" ? "Pickup" : "Delivery fee"} value={totals.deliveryFee === 0 ? "FREE" : formatUGX(totals.deliveryFee)} />
            {totals.expressFee > 0 && <Row label="Express rush" value={formatUGX(totals.expressFee)} />}
            <div className="flex justify-between pt-2 text-lg font-extrabold"><span>Total</span><span>{formatUGX(totals.total)}</span></div>
          </div>
          <Button type="submit" disabled={mutation.isPending} className="mt-4 h-12 w-full text-base font-bold">
            {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {payment === "cash" ? "Place Order" : `Pay ${formatUGX(totals.total)}`}
          </Button>
        </div>
      </aside>
    </form>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{label}</span><span className="font-semibold">{value}</span></div>;
}
