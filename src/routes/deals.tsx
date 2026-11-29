import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { BadgePercent } from "lucide-react";
import { getDeals } from "@/lib/catalog.functions";
import { ProductCollection } from "@/components/shop/ProductCollection";
import { CatalogueError, CatalogueLoading } from "@/components/shop/CatalogueStates";

const dealsQuery = queryOptions({ queryKey: ["deals"], queryFn: () => getDeals() });
export const Route = createFileRoute("/deals")({
  loader: ({ context }) => context.queryClient.ensureQueryData(dealsQuery),
  head: () => ({ meta: [{ title: "Deals & Offers — CostMart Supermarket" }, { name: "description", content: "Shop discounted CostMart groceries, kitchenware, household essentials and more in Kampala." }, { property: "og:title", content: "Deals & Offers — CostMart" }, { property: "og:description", content: "Current CostMart discounts with delivery or pickup." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: DealsPage,
  pendingComponent: CatalogueLoading,
  errorComponent: CatalogueError,
});
function DealsPage() {
  const { data } = useSuspenseQuery(dealsQuery);
  return <div className="mx-auto max-w-7xl px-4 pt-8"><h1 className="flex items-center gap-3 text-2xl font-extrabold md:text-3xl"><BadgePercent className="h-8 w-8 text-brand-red" />Deals & Offers</h1><ProductCollection products={data} departments offersOnly /></div>;
}