import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog.functions";
import { useCart } from "@/hooks/use-cart";
import { useFavourites } from "@/hooks/use-favourites";
import { Button } from "@/components/ui/button";

export function FavouriteButton({ product }: { product: Product }) {
  const { ids, toggle } = useFavourites();
  const saved = ids.includes(product.id);
  const label = `${saved ? "Remove" : "Save"} ${product.title} ${product.unit} ${saved ? "from" : "to"} favourites`;
  return <Button type="button" variant="outline" size="icon" aria-label={label} title={label} aria-pressed={saved} onClick={() => toggle(product.id)} className="shrink-0 bg-background shadow-card"><Heart className={saved ? "fill-brand-red text-brand-red" : "text-muted-foreground"} /></Button>;
}

export function ProductActions({ product }: { product: Product }) {
  const { add, qtyOf, setQty, setOpen } = useCart();
  const qty = qtyOf(product.id);
  if (qty === 0) return <Button type="button" disabled={product.stock <= 0} className="h-11 w-full" onClick={() => { add(product); toast.success(`${product.title} added to basket`); setOpen(true); }}><ShoppingCart />{product.stock <= 0 ? "Sold out" : "Add to Cart"}</Button>;
  return <div className="flex h-11 items-center justify-between rounded-md border-2 border-primary bg-accent">
    <Button type="button" variant="ghost" size="icon" aria-label={`Remove one ${product.title}`} onClick={() => setQty(product.id, qty - 1)}><Minus /></Button>
    <span className="text-sm font-bold text-accent-foreground" aria-label="Quantity in cart">{qty}</span>
    <Button type="button" variant="ghost" size="icon" aria-label={`Add one more ${product.title}`} disabled={qty >= product.stock} onClick={() => setQty(product.id, qty + 1)}><Plus /></Button>
  </div>;
}