import { Link } from "@tanstack/react-router";
import { ShopImage } from "@/components/shop/ShopImage";
import { Minus, Plus, ShoppingBasket, Trash2, Truck } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { FREE_DELIVERY_THRESHOLD, estimatedDeliveryFee, formatUGX } from "@/lib/store";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, subtotal, count } = useCart();
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const fee = estimatedDeliveryFee(subtotal);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-4">
          <SheetTitle>My Basket ({count})</SheetTitle>
          <SheetDescription className="sr-only">Items in your basket</SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingBasket className="h-14 w-14 text-muted-foreground" />
            <p className="font-semibold">Your basket is empty</p>
            <p className="text-sm text-muted-foreground">Add fresh bread, groceries and more to get started.</p>
          </div>
        ) : (
          <>
            <div className="border-b border-border bg-accent p-4">
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-accent-foreground">
                <Truck className="h-4 w-4" />
                {remaining > 0 ? <>Add <b>{formatUGX(remaining)}</b> more for Free Delivery!</> : <>You've unlocked <b>Free Delivery!</b></>}
              </p>
              <Progress value={Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)} className="h-2" />
            </div>
            <ul className="flex-1 divide-y divide-border overflow-y-auto">
              {lines.map((l) => (
                <li key={l.productId} className="grid grid-cols-[64px_minmax(0,1fr)_auto] gap-3 p-4">
                  <ShopImage src={l.image} alt="" width={64} height={64} className="h-16 w-16 rounded-lg bg-muted object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{l.title}</p>
                    <p className="text-xs text-muted-foreground">{l.unit} · {formatUGX(l.price)}</p>
                    <div className="mt-2 inline-flex items-center rounded-lg border border-border">
                      <button type="button" aria-label={`Decrease ${l.title}`} onClick={() => setQty(l.productId, l.quantity - 1)} className="p-1.5"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-8 text-center text-sm font-semibold">{l.quantity}</span>
                      <button type="button" aria-label={`Increase ${l.title}`} disabled={l.quantity >= l.stock} onClick={() => setQty(l.productId, l.quantity + 1)} className="p-1.5 disabled:opacity-40"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm font-bold">{formatUGX(l.price * l.quantity)}</span>
                    <button type="button" aria-label={`Remove ${l.title}`} onClick={() => setQty(l.productId, 0)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-2 border-t border-border p-4">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatUGX(subtotal)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Est. delivery (from)</span><span className="font-semibold">{fee === 0 ? "FREE" : formatUGX(fee)}</span></div>
              <div className="flex justify-between text-base font-extrabold"><span>Total</span><span>{formatUGX(subtotal + fee)}</span></div>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground hover:bg-primary-deep"
              >
                Proceed to Checkout
              </Link>
              <p className="text-center text-xs text-muted-foreground">Free in-store pickup available at checkout</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
