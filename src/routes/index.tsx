import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopImage } from "@/components/shop/ShopImage";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { BadgePercent, ChevronRight, Leaf, Store, Truck } from "lucide-react";
import { getHome } from "@/lib/catalog.functions";
import { ProductRail } from "@/components/shop/ProductRail";
import { STORE } from "@/lib/store";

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

const TRUST = [
  { icon: Truck, title: "Fast Kampala Delivery", text: "Same-day delivery or express 60–90 min." },
  { icon: Store, title: "Free Store Pickup", text: "Collect ready bags at Old Kampala opposite Gaddafi Mosque." },
  { icon: Leaf, title: "Daily Fresh Stock", text: "Bakery warm batches, fresh produce, verified retail quality." },
  { icon: BadgePercent, title: "Everyday Best Prices", text: "Fair retail supermarket pricing with weekly discounts." },
];

function Home() {
  const { data } = useSuspenseQuery(homeQuery);
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pt-4 md:pt-6">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="relative overflow-hidden rounded-3xl bg-foreground">
            <img src="/images/hero.webp" alt="Fresh bread, produce and groceries at CostMart" fetchPriority="high" width={1400} height={788} className="absolute inset-0 h-full w-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-linear-to-r from-foreground/90 via-foreground/50 to-transparent" />
            <div className="relative flex min-h-[300px] max-w-md flex-col justify-center gap-4 p-6 text-background md:min-h-[400px] md:p-10">
              <span className="w-fit rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wide">Warm from our oven</span>
              <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">Fresh groceries, delivered across Kampala today.</h1>
              <p className="text-sm opacity-90 md:text-base">Bakery batches, fresh matooke, household essentials and more — from {STORE.shortAddress}.</p>
              <div className="flex flex-wrap gap-2">
                <Link to="/category/$slug" params={{ slug: "groceries" }} className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-primary-deep">Shop Groceries</Link>
                <Link to="/category/$slug" params={{ slug: "bakery" }} className="rounded-xl bg-background px-5 py-3 text-sm font-bold text-foreground hover:bg-secondary">Fresh Bakery</Link>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            <PromoTile slug="kitchenware" label="Imported cookware sets" sub="Up to 25% off" img={data.categories.find((c) => c.slug === "kitchenware")?.image_url} tone="bg-accent" />
            <PromoTile slug="toys" label="Kids ride-on toys" sub="Gifts from UGX 12,000" img={data.categories.find((c) => c.slug === "toys")?.image_url} tone="bg-secondary" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-6 lg:grid-cols-4">
        {TRUST.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-3 rounded-2xl sm:flex-row border border-border bg-muted p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Icon className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="text-sm font-bold">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10">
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

function PromoTile({ slug, label, sub, img, tone }: { slug: string; label: string; sub: string; img: string | null | undefined; tone: string }) {
  return (
    <Link to="/category/$slug" params={{ slug }} className={`group relative flex min-h-[140px] items-end overflow-hidden rounded-3xl ${tone} p-4`}>
      {img && <ShopImage src={img} alt="" width={300} height={300} className="absolute -right-4 -top-2 h-1/2 w-auto sm:h-[85%] rounded-2xl object-cover opacity-90 transition group-hover:scale-105" />}
      <div className="relative">
        <p className="text-xs font-bold text-brand-red">{sub}</p>
        <p className="max-w-[60%] text-base font-extrabold leading-tight">{label}</p>
        <span className="mt-1 flex items-center text-xs font-semibold text-primary">Shop now <ChevronRight className="h-3 w-3" /></span>
      </div>
    </Link>
  );
}
