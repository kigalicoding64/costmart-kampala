import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Receipt, Search, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

const item = "flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium text-muted-foreground";
const active = { className: "text-primary" };

export function MobileDock() {
  const { count, setOpen } = useCart();
  return (
    <nav aria-label="App navigation" className="fixed inset-x-0 bottom-0 z-50 flex border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      <Link to="/" className={item} activeProps={active} activeOptions={{ exact: true }}><Home className="h-5 w-5" />Home</Link>
      <Link to="/categories" className={item} activeProps={active}><LayoutGrid className="h-5 w-5" />Categories</Link>
      <Link to="/search" search={{ q: "", category: "all" }} className={item} activeProps={active}><Search className="h-5 w-5" />Search</Link>
      <Link to="/orders" className={item} activeProps={active}><Receipt className="h-5 w-5" />Orders</Link>
      <button type="button" onClick={() => setOpen(true)} className={item}>
        <span className="relative">
          <ShoppingCart className="h-5 w-5" />
          {count > 0 && <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-brand-red-foreground">{count}</span>}
        </span>
        Cart
      </button>
    </nav>
  );
}
