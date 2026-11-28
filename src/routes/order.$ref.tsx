import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { PartyPopper } from "lucide-react";
import { getOrdersByRefs } from "@/lib/orders.functions";
import { OrderReceipt, type OrderView } from "@/components/shop/OrderReceipt";
import { STORE } from "@/lib/store";

const q = (ref: string) =>
  queryOptions({
    queryKey: ["order", ref],
    queryFn: async () => {
      if (!/^CM-\d{4}-\d{5}$/.test(ref)) throw notFound();
      const rows = await getOrdersByRefs({ data: { refs: [ref] } });
      const o = rows[0];
      if (!o) throw notFound();
      return o as unknown as OrderView;
    },
  });

export const Route = createFileRoute("/order/$ref")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(q(params.ref)),
  head: () => ({
    meta: [
      { title: "Order Confirmed — CostMart Supermarket" },
      { name: "description", content: "Your CostMart order receipt." },
      { property: "og:title", content: "Order Confirmed — CostMart" },
      { property: "og:description", content: "Your CostMart order receipt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderPage,
  notFoundComponent: () => <p className="px-4 py-20 text-center">We couldn't find that order.</p>,
  errorComponent: () => <p className="px-4 py-20 text-center">Couldn't load this order. Please refresh.</p>,
});

function OrderPage() {
  const { ref } = Route.useParams();
  const { data } = useSuspenseQuery(q(ref));
  return (
    <div className="mx-auto max-w-2xl px-4 pt-8">
      <div className="mb-6 text-center">
        <PartyPopper className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Thank you, {data.customer_name.split(" ")[0]}!</h1>
        <p className="text-sm text-muted-foreground">Your order has been received. Questions? Call {STORE.phone} or WhatsApp {STORE.whatsapp}.</p>
      </div>
      <OrderReceipt order={data} />
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/orders" className="rounded-xl border border-border px-5 py-3 text-sm font-bold">My Orders</Link>
        <Link to="/" className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">Continue shopping</Link>
      </div>
    </div>
  );
}
