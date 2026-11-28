import { Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import type { Product } from "@/lib/catalog.functions";
import { discountPercent, formatUGX } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const { add, qtyOf, setQty, setOpen } = useCart();
  const qty = qtyOf(product.id);
  const off = discountPercent(product.price_ugx, product.compare_at_price_ugx);
  const out = product.stock <= 0;
  const low = !out && product.stock <= 5;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={`${product.title} ${product.unit}`}
          loading="lazy"
          width={300}
          height={300}
          className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${out ? "opacity-50 grayscale" : ""}`}
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {off > 0 && (
            <span className="rounded-full bg-brand-red px-2 py-0.5 text-xs font-bold text-brand-red-foreground">-{off}%</span>
          )}
          {out && <span className="rounded-full bg-foreground px-2 py-0.5 text-xs font-semibold text-background">Out of stock</span>}
          {low && <span className="rounded-full bg-warning px-2 py-0.5 text-xs font-semibold text-foreground">Only {product.stock} left</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="text-xs font-medium text-muted-foreground">{product.unit}</span>
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-tight text-foreground">{product.title}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3 w-3 fill-warning text-warning" /> {Number(product.rating_avg).toFixed(1)}
        </div>
        <div className="mt-auto pt-1">
          <div className="text-base font-extrabold text-foreground">{formatUGX(product.price_ugx)}</div>
          {off > 0 && product.compare_at_price_ugx && (
            <div className="text-xs text-muted-foreground line-through">{formatUGX(product.compare_at_price_ugx)}</div>
          )}
        </div>
        <div className="pt-2">
          {qty === 0 ? (
            <button
              type="button"
              disabled={out}
              onClick={() => {
                add(product);
                setOpen(true);
              }}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary-deep disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
            >
              <ShoppingCart className="h-4 w-4" /> {out ? "Sold out" : "Add to Cart"}
            </button>
          ) : (
            <div className="flex h-10 items-center justify-between rounded-xl border-2 border-primary bg-accent">
              <button type="button" aria-label={`Remove one ${product.title}`} onClick={() => setQty(product.id, qty - 1)} className="flex h-full w-10 items-center justify-center text-accent-foreground">
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-accent-foreground" aria-label="Quantity in cart">{qty}</span>
              <button type="button" aria-label={`Add one more ${product.title}`} disabled={qty >= product.stock} onClick={() => setQty(product.id, qty + 1)} className="flex h-full w-10 items-center justify-center text-accent-foreground disabled:opacity-40">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
