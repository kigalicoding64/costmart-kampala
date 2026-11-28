import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { searchProducts } from "@/lib/catalog.functions";
import { ProductCard } from "@/components/shop/ProductCard";
import { HeaderSearch } from "@/components/shop/SiteHeader";

const q = (term: string, category: string) =>
  queryOptions({ queryKey: ["search", term, category], queryFn: () => searchProducts({ data: { q: term, category } }) });

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(
    z.object({ q: fallback(z.string(), "").default(""), category: fallback(z.string(), "all").default("all") }),
  ),
  head: () => ({
    meta: [
      { title: "Search — CostMart Supermarket" },
      { name: "description", content: "Search CostMart's groceries, bakery, household and more." },
      { property: "og:title", content: "Search — CostMart Supermarket" },
      { property: "og:description", content: "Find products at CostMart Supermarket." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q: term, category } = Route.useSearch();
  const { data, isPending } = useQuery(q(term, category));
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <div className="mb-4 md:hidden"><HeaderSearch /></div>
      <h1 className="mb-4 text-xl font-extrabold md:text-2xl">{term ? <>Results for "{term}"</> : "Browse all products"}</h1>
      {isPending ? (
        <p className="text-muted-foreground">Searching…</p>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {data.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p className="text-muted-foreground">No products found. Try another word like "bread" or "milk".</p>
      )}
    </div>
  );
}
