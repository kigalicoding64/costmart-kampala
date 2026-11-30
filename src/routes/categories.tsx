import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopImage } from "@/components/shop/ShopImage";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getCategories } from "@/lib/catalog.functions";

const q = queryOptions({ queryKey: ["categories"], queryFn: () => getCategories() });

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "All Departments — CostMart Supermarket" },
      { name: "description", content: "Browse every CostMart department: bakery, kitchenware, toys, groceries, household and beverages." },
      { property: "og:title", content: "All Departments — CostMart Supermarket" },
      { property: "og:description", content: "Browse every CostMart department." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(q),
  component: () => {
    const { data } = useSuspenseQuery(q);
    return (
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <h1 className="mb-4 text-2xl font-extrabold">All Departments</h1>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {data.map((c) => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <ShopImage src={c.image_url ?? undefined} alt="" width={300} height={200} className="aspect-[3/2] w-full object-cover" />
              <p className="p-3 text-sm font-bold">{c.name}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  },
  errorComponent: () => <p className="px-4 py-20 text-center">Couldn't load departments.</p>,
  notFoundComponent: () => <p className="px-4 py-20 text-center">Not found.</p>,
});
