import { Link, useNavigate } from "@tanstack/react-router";
import { ShopImage } from "@/components/shop/ShopImage";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ChevronDown, Heart, LayoutGrid, MapPin, MessageCircle, Phone, Search, ShoppingCart, User, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { searchProducts } from "@/lib/catalog.functions";
import { DEPARTMENTS } from "@/lib/departments";
import { STORE, formatUGX } from "@/lib/store";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function SiteHeader() {
  return (
    <header>
      <UtilityBar />
      <MainHeader />
      <DepartmentNav />
    </header>
  );
}

function UtilityBar() {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs">
        <span className="hidden items-center gap-1.5 lg:flex">
          <MapPin className="h-3.5 w-3.5 text-brand-red" /> {STORE.shortAddress} · {STORE.hours}
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <Zap className="h-3.5 w-3.5 text-warning" /> Same-Day Kampala Delivery & Free In-Store Pickup
        </span>
        <a href={STORE.whatsappHref} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 font-semibold hover:text-primary sm:flex">
          <MessageCircle className="h-3.5 w-3.5 text-primary" /> {STORE.whatsapp}
        </a>
      </div>
    </div>
  );
}

function MainHeader() {
  const { count, subtotal, setOpen } = useCart();
  return (
    <div className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 md:gap-6">
        <Link to="/" className="shrink-0" aria-label="CostMart Supermarket home">
          <img src="/images/costmart-logo.png" alt="CostMart Supermarket" width={180} height={45} className="h-9 w-auto md:h-12" />
        </Link>
        <div className="hidden md:block">
          <HeaderSearch />
        </div>
        <div className="col-start-3 flex items-center justify-end gap-1 md:gap-2">
          <Link to="/orders" className="hidden flex-col items-center rounded-xl px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary lg:flex">
            <User className="h-5 w-5" /> My Orders
          </Link>
          <a href={STORE.phoneHref} className="hidden flex-col items-center rounded-xl px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary lg:flex">
            <Phone className="h-5 w-5" /> Call us
          </a>
          <Link to="/orders" aria-label="Wishlist and orders" className="hidden rounded-xl p-2 hover:bg-secondary md:block lg:hidden">
            <Heart className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-primary-foreground hover:bg-primary-deep"
            aria-label={`Open cart, ${count} items`}
          >
            <span className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-brand-red-foreground">
                {count}
              </span>
            </span>
            <span className="hidden text-left text-xs leading-tight sm:block">
              <span className="block opacity-80">My Cart</span>
              <span className="block font-bold">{formatUGX(subtotal)}</span>
            </span>
          </button>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <HeaderSearch />
      </div>
    </div>
  );
}

export function HeaderSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState("all");
  const [focused, setFocused] = useState(false);
  const search = useServerFn(searchProducts);
  const wrap = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);

  const { data } = useQuery({
    queryKey: ["instant-search", debounced, category],
    queryFn: () => search({ data: { q: debounced, category } }),
    enabled: debounced.length >= 2,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    navigate({ to: "/search", search: { q: q.trim(), category } });
  };

  return (
    <form ref={wrap} onSubmit={submit} className="relative" role="search" onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) setFocused(false); }}>
      <div className="flex h-11 overflow-hidden rounded-xl border-2 border-primary bg-background">
        <select
          aria-label="Department"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="hidden border-r border-border bg-muted px-3 text-sm font-medium text-foreground outline-hidden sm:block"
        >
          <option value="all">All Departments</option>
          {DEPARTMENTS.map((d) => (
            <option key={d.slug} value={d.slug}>{d.short}</option>
          ))}
        </select>
        <input
          type="search"
          value={q}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search bread, matooke, kettles, toys…"
          aria-label="Search products"
          className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-hidden placeholder:text-muted-foreground"
        />
        <button type="submit" className="flex items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-deep">
          <Search className="h-4 w-4" /> <span className="hidden lg:inline">Search</span>
        </button>
      </div>
      {focused && debounced.length >= 2 && data && (
        <div className="absolute inset-x-0 top-12 z-50 max-h-96 overflow-auto rounded-xl border border-border bg-popover p-2 shadow-lift">
          {data.length === 0 ? (
            <p className="p-3 text-sm text-muted-foreground">No products match "{debounced}"</p>
          ) : (
            data.slice(0, 8).map((p) => (
              <Link
                key={p.id}
                to="/search"
                search={{ q: p.title, category: "all" }}
                onClick={() => setFocused(false)}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-secondary"
              >
                <ShopImage src={p.images[0]} alt="" width={40} height={40} className="h-10 w-10 rounded-md object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{p.title}</span>
                  <span className="block text-xs text-muted-foreground">{p.unit}</span>
                </span>
                <span className="shrink-0 text-sm font-bold">{formatUGX(p.price_ugx)}</span>
              </Link>
            ))
          )}
        </div>
      )}
    </form>
  );
}

function DepartmentNav() {
  return (
    <nav className="sticky top-0 z-40 hidden border-b border-border bg-background/95 backdrop-blur md:block" aria-label="Departments">
      <div className="mx-auto flex max-w-7xl items-center gap-1 px-4">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 bg-brand-red px-4 py-3 text-sm font-semibold text-brand-red-foreground">
            <LayoutGrid className="h-4 w-4" /> Shop by Department <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            {DEPARTMENTS.map((d) => (
              <DropdownMenuItem key={d.slug} asChild>
                <Link to="/category/$slug" params={{ slug: d.slug }}>{d.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="no-scrollbar flex overflow-x-auto">
          {DEPARTMENTS.map((d) => (
            <Link
              key={d.slug}
              to="/category/$slug"
              params={{ slug: d.slug }}
              className="whitespace-nowrap px-3 py-3 text-sm font-medium text-foreground hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              {d.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
