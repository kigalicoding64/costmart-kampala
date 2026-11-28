import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/catalog.functions";

export type CartLine = {
  productId: string;
  title: string;
  unit: string;
  image: string | undefined;
  price: number;
  stock: number;
  quantity: number;
};

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (p: Product) => void;
  setQty: (productId: string, qty: number) => void;
  qtyOf: (productId: string) => number;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "costmart-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore broken saved basket */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((p: Product) => {
    setLines((prev) => {
      const ex = prev.find((l) => l.productId === p.id);
      if (ex) return prev.map((l) => (l.productId === p.id ? { ...l, quantity: Math.min(l.quantity + 1, p.stock) } : l));
      return [
        ...prev,
        { productId: p.id, title: p.title, unit: p.unit, image: p.images[0], price: p.price_ugx, stock: p.stock, quantity: 1 },
      ];
    });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(qty, l.stock) } : l)),
    );
  }, []);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      subtotal: lines.reduce((s, l) => s + l.quantity * l.price, 0),
      open,
      setOpen,
      add,
      setQty,
      qtyOf: (id) => lines.find((l) => l.productId === id)?.quantity ?? 0,
      clear: () => setLines([]),
    }),
    [lines, open, add, setQty],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

const ORDERS_KEY = "costmart-orders-v1";
export function getSavedOrderRefs(): string[] {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}
export function saveOrderRef(ref: string) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify([ref, ...getSavedOrderRefs().filter((r) => r !== ref)].slice(0, 50)));
}
