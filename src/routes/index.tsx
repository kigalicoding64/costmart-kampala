import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopImage } from "@/components/shop/ShopImage";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { HomeCarousel } from "@/components/shop/HomeCarousel";
import { getHome } from "@/lib/catalog.functions";
import { ProductRail } from "@/components/shop/ProductRail";

const homeQuery = queryOptions({ queryKey: ["home"], queryFn: () => getHome() });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CostMart Supermarket — Groceries Delivered in Kampala" },
      { name: "description", content: "Fresh bakery, produce, household, kitchenware, toys and drinks from CostMart, Old Kampala. Same-day delivery or free pickup." },
      { property: "og:title", content: "CostMart Supermarket — Groceries Delivered in Kampala" },
      { property: "og:description", content: "Same-day Kampala delivery & free in-store pickup opposite Gaddafi Mosque." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(homeQuery),
  component: Home,
});

function Home() {
  const { data } = useSuspenseQuery(homeQuery);
  return (
    <div>
      <HomeCarousel />

      <section className="mx-auto max-w-7xl px-4 pt-6">
        <h2 className="mb-4 text-lg font-extrabold md:text-2xl">Shop by Category</h2>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {data.categories.map((c) => (
            <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }} className="group overflow-hidden rounded-2xl border border-border bg-card text-center shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="aspect-square overflow-hidden bg-muted">
                <ShopImage src={c.image_url ?? undefined} alt="" loading="lazy" width={200} height={200} className="h-full w-full object-cover transition group-hover:scale-105" />
              </div>
              <p className="px-2 py-2 text-xs font-semibold leading-tight md:text-sm">{c.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {data.categories.map((c) => (
        <ProductRail key={c.slug} title={c.name} slug={c.slug} count={data.counts[c.slug] ?? 0} products={data.products.filter((p) => p.category === c.slug)} />
      ))}
    </div>
  );
}

