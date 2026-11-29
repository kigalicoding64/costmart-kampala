import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog.functions";
import { discountPercent, formatUGX } from "@/lib/store";
import { ShopImage } from "./ShopImage";
import { ProductActions, FavouriteButton } from "./ProductActions";

export function ProductCard({ product }: { product: Product }) {
  const off = discountPercent(product.price_ugx, product.compare_at_price_ugx);
  const out = product.stock <= 0;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link to="/product/$slug" params={{ slug: product.slug }} aria-label={`View ${product.title} ${product.unit}`}>
          <ShopImage src={product.images[0]} alt={`${product.title} ${product.unit}`} loading="lazy" width={300} height={300} className={`h-full w-full object-contain transition duration-300 motion-safe:group-hover:scale-105 ${out ? "opacity-50 grayscale" : ""}`} />
        </Link>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col gap-1">
          {off > 0 && <span className="w-fit rounded-md bg-brand-red px-2 py-1 text-xs font-bold text-brand-red-foreground">-{off}%</span>}
        </div>
        <div className="absolute right-2 top-2"><FavouriteButton product={product} /></div>
        {out && <span className="absolute inset-x-0 bottom-0 bg-foreground py-1 text-center text-xs font-semibold text-background">Out of stock</span>}
        {!out && product.stock <= 5 && <span className="absolute inset-x-0 bottom-0 bg-warning py-1 text-center text-xs font-semibold text-foreground">Only {product.stock} left</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="text-xs font-medium text-muted-foreground">{product.unit}</span>
        <h3 className="min-h-[2.5rem] text-sm font-semibold leading-tight"><Link to="/product/$slug" params={{ slug: product.slug }} className="line-clamp-2 hover:text-primary">{product.title}</Link></h3>
        <div className="mt-auto pt-2">
          <p className="text-base font-extrabold">{formatUGX(product.price_ugx)}</p>
          <p className="min-h-4 text-xs text-muted-foreground line-through">{off > 0 && product.compare_at_price_ugx ? formatUGX(product.compare_at_price_ugx) : ""}</p>
        </div>
        <div className="pt-2"><ProductActions product={product} /></div>
      </div>
    </article>
  );
}
