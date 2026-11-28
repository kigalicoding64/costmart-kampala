import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Receipt } from "lucide-react";
import { getSavedOrderRefs } from "@/hooks/use-cart";
import { getOrdersByRefs } from "@/lib/orders.functions";
import { OrderReceipt, type OrderView } from "@/components/shop/OrderReceipt";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "My Orders — CostMart Supermarket" },
      { name: "description", content: "Track your CostMart orders." },
      { property: "og:title", content: "My Orders — CostMart" },
      { property: "og:description", content: "Track your CostMart orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const [refs, setRefs] = useState<string[] | null>(null);
  useEffect(() => setRefs(getSavedOrderRefs()), []);
  const fetchOrders = useServerFn(getOrdersByRefs);
  const { data, isPending } = useQuery({
    queryKey: ["my-orders", refs],
    queryFn: () => fetchOrders({ data: { refs: refs ?? [] } }),
    enabled: refs !== null,
  });

  return (
    <div className="mx-auto max-w-2xl px-4 pt-8">
      <h1 className="mb-1 text-2xl font-extrabold">My Orders</h1>
      <p className="mb-6 text-sm text-muted-foreground">Orders placed on this device.</p>
      {refs === null || (refs.length > 0 && isPending) ? (
        <p className="text-muted-foreground">Loading your orders…</p>
      ) : !data || data.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
          <Receipt className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-2 font-semibold">No orders yet</p>
          <Link to="/" className="mt-4 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">Start shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">{data.map((o) => <OrderReceipt key={o.order_ref} order={o as unknown as OrderView} />)}</div>
      )}
    </div>
  );
}
