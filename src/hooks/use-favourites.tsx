import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toggleFavourite } from "@/lib/shopping";

type FavouritesContext = { ids: string[]; loaded: boolean; toggle: (id: string) => void };
const Context = createContext<FavouritesContext | null>(null);
const KEY = "costmart-favourites-v1";

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setIds(saved.filter((id): id is string => typeof id === "string").slice(0, 300));
    } catch { /* ignore invalid saved favourites */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage unavailable */ } }
  }, [ids, loaded]);
  const value = useMemo(() => ({ ids, loaded, toggle: (id: string) => setIds((prev) => toggleFavourite(prev, id)) }), [ids, loaded]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useFavourites() {
  const value = useContext(Context);
  if (!value) throw new Error("FavouritesProvider is required");
  return value;
}