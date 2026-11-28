import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { getCategoryProducts } from "@/lib/catalog.functions";
import { ProductCard } from "@/components/shop/ProductCard";
import { DEPARTMENTS } from "@/lib/departments";

const q = (slug: string, sort: string) =>
  queryOptions({ queryKey: ["category", slug, sort], queryFn: () => getCategoryProducts({ data: { slug, sort } }) });

export const Route = createFileRoute("/category/$slug")({
  validateSearch: zodValidator(z.object({ sort: fallback(z.string(), "popular").default("popular") })),
  loaderDeps: ({ search }) => ({ sort: String(search["sort"] ?? "popular") }),
  loader: ({ context, params, deps }) => context.queryClient.ensureQueryData(q(params.slug, deps.sort)),
  head: ({ loaderData }) => {
    const name = loaderData?.category.name ?? "Department";
    return {
      meta: [
        { title: `${name} — CostMart Supermarket Kampala` },
        { name: "description", content: `Shop ${name} online at CostMart, Old Kampala. Same-day delivery or free pickup.` },
        { property: "og:title", content: `${name} — CostMart Supermarket` },
        { property: "og:description", content: `Shop ${name} with same-day Kampala delivery.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-4 py-20 text-center">
      <p className="text-xl font-bold">Department not found</p>
      <Link to="/" className="mt-4 inline-block font-semibold text-primary">Back to home</Link>
    </div>
  ),
  errorComponent: () => <p className="mx-auto max-w-7xl px-4 py-20 text-center">Couldn't load this department. Please refresh.</p>,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(q(slug, sort));
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <nav className="mb-2 text-xs text-muted-foreground"><Link to="/" className="hover:text-primary">Home</Link> / {data.category.name}</nav>
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {DEPARTMENTS.map((d) => (
          <Link key={d.slug} to="/category/$slug" params={{ slug: d.slug }} className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium ${d.slug === slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary"}`}>
            {d.short}
          </Link>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold md:text-3xl">{data.category.name}</h1>
          <p className="text-sm text-muted-foreground">{data.products.length} products</p>
        </div>
        <select aria-label="Sort products" value={sort} onChange={(e) => navigate({ search: { sort: e.target.value } })} className="h-10 rounded-xl border border-border bg-background px-3 text-sm">
          <option value="popular">Most popular</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {data.products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
