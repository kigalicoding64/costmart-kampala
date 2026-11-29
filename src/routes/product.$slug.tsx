import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { MessageCircle, Truck, Store, ZoomIn } from "lucide-react";
import { getProduct } from "@/lib/catalog.functions";
import { STORE, discountPercent, formatUGX } from "@/lib/store";
import { DEPARTMENTS } from "@/lib/departments";
import { ProductActions, FavouriteButton } from "@/components/shop/ProductActions";
import { ShopImage } from "@/components/shop/ShopImage";
import { ProductRail } from "@/components/shop/ProductRail";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CatalogueError, CatalogueLoading } from "@/components/shop/CatalogueStates";

const productQuery = (slug: string) => queryOptions({ queryKey: ["product", slug], queryFn: () => getProduct({ data: { slug } }) });
export const Route = createFileRoute("/product/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(productQuery(params.slug)),
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    const title = `${product?.title ?? "Product"} — CostMart Supermarket`;
    const description = product ? `${product.title}, ${product.unit} — ${formatUGX(product.price_ugx)}. ${product.description} Shop CostMart, Old Kampala.` : "Shop products at CostMart Supermarket, Old Kampala.";
    const image = product?.images.find((url) => url.startsWith("https://"));
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : [])] };
  },
  component: ProductPage,
  pendingComponent: CatalogueLoading,
  errorComponent: CatalogueError,
  notFoundComponent: () => <div className="py-20 text-center"><h1 className="text-xl font-bold">Product not found</h1><Button asChild variant="link"><Link to="/categories">Browse departments</Link></Button></div>,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(productQuery(slug));
  const { product } = data;
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const department = DEPARTMENTS.find((d) => d.slug === product.category)?.name ?? product.category;
  const off = discountPercent(product.price_ugx, product.compare_at_price_ugx);
  const share = () => {
    const text = `${product.title} (${product.unit}) — ${formatUGX(product.price_ugx)} at CostMart Supermarket\n${window.location.href}`;
    window.open(`${STORE.whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };
  return <div>
    <div className="mx-auto max-w-7xl px-4 pt-6">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-xs text-muted-foreground"><Link to="/">Home</Link><span>/</span><Link to="/category/$slug" params={{ slug: product.category }}>{department}</Link><span>/</span><span>{product.title}</span></nav>
      <div className="grid gap-7 md:grid-cols-2 md:gap-12">
        <div>
          <Button type="button" variant="ghost" className="relative h-auto w-full overflow-hidden rounded-lg bg-muted p-0" onClick={() => setZoom(true)} aria-label={`Zoom photo of ${product.title}`}>
            <ShopImage src={product.images[selected] ?? product.images[0]} alt={`${product.title} ${product.unit}`} width={600} height={600} className="aspect-square max-h-[540px] w-full object-contain" />
            <span className="absolute bottom-3 right-3 rounded-md bg-background p-2 text-foreground shadow-card"><ZoomIn /></span>
          </Button>
          {product.images.length > 1 && <div className="mt-3 flex gap-2">{product.images.map((src, i) => <Button type="button" key={src} variant="outline" aria-label={`Photo ${i + 1}`} aria-pressed={selected === i} className={`h-16 w-16 p-1 ${selected === i ? "border-primary" : ""}`} onClick={() => setSelected(i)}><ShopImage src={src} alt="" className="h-full w-full object-contain" /></Button>)}</div>}
        </div>
        <div className="flex flex-col items-start gap-4 md:py-4">
          <Link to="/category/$slug" params={{ slug: product.category }} className="text-sm font-semibold text-primary">{department}</Link>
          <div className="flex w-full items-start justify-between gap-3"><h1 className="text-2xl font-extrabold leading-tight md:text-3xl">{product.title}</h1><FavouriteButton product={product} /></div>
          <p className="text-sm text-muted-foreground">{product.unit}</p>
          <div className="flex flex-wrap items-center gap-3"><span className="text-3xl font-extrabold">{formatUGX(product.price_ugx)}</span>{off > 0 && <><span className="text-sm text-muted-foreground line-through">{formatUGX(product.compare_at_price_ugx ?? 0)}</span><span className="rounded-md bg-brand-red px-2 py-1 text-xs font-bold text-brand-red-foreground">Save {off}%</span></>}</div>
          <p className={`text-sm font-semibold ${product.stock <= 0 ? "text-destructive" : "text-primary"}`}>{product.stock <= 0 ? "Out of stock" : product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}</p>
          <div className="w-full max-w-sm"><ProductActions product={product} /></div>
          <Button type="button" variant="outline" onClick={share}><MessageCircle />Share on WhatsApp</Button>
          <div className="w-full border-y border-border py-5"><h2 className="mb-2 text-base font-bold">About this product</h2><p className="text-sm leading-relaxed text-muted-foreground">{product.description || `${product.title}, ${product.unit}.`}</p><dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-muted-foreground">Pack / unit</dt><dd className="font-semibold">{product.unit}</dd></div><div><dt className="text-muted-foreground">Department</dt><dd className="font-semibold">{department}</dd></div></dl></div>
          <p className="flex items-center gap-2 text-sm"><Truck className="h-4 w-4 text-primary" />Same-day Kampala delivery</p>
          <p className="flex items-center gap-2 text-sm"><Store className="h-4 w-4 text-primary" />Free pickup · Ready in 30 mins</p>
        </div>
      </div>
    </div>
    <ProductRail title="You might also like" slug={product.category} count={data.related.length} products={data.related} />
    <Dialog open={zoom} onOpenChange={setZoom}><DialogContent className="max-h-[85dvh] max-w-3xl overflow-auto p-4 pt-12"><DialogTitle>{product.title}</DialogTitle><DialogDescription>{product.unit}</DialogDescription><ShopImage src={product.images[selected] ?? product.images[0]} alt={product.title} className="max-h-[65dvh] w-full object-contain" /></DialogContent></Dialog>
  </div>;
}