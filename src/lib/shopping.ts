import type { Product } from "./catalog.functions";
import { DISTANCE_TIERS, type DistanceTierId } from "./store";

export type ProductFilters = { price: string; inStock: boolean; offers: boolean; department: string; sort: string };
export const DEFAULT_FILTERS: ProductFilters = { price: "all", inStock: false, offers: false, department: "all", sort: "popular" };

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const result = products.filter((p) => {
    if (filters.department !== "all" && p.category !== filters.department) return false;
    if (filters.inStock && p.stock <= 0) return false;
    if (filters.offers && (p.compare_at_price_ugx ?? 0) <= p.price_ugx) return false;
    if (filters.price === "under-10000" && p.price_ugx >= 10000) return false;
    if (filters.price === "10000-30000" && (p.price_ugx < 10000 || p.price_ugx > 30000)) return false;
    if (filters.price === "over-30000" && p.price_ugx <= 30000) return false;
    return true;
  });
  return result.sort((a, b) => filters.sort === "price-asc" ? a.price_ugx - b.price_ugx : filters.sort === "price-desc" ? b.price_ugx - a.price_ugx : Number(b.is_featured) - Number(a.is_featured) || a.title.localeCompare(b.title));
}

export function toggleFavourite(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

export function planReorder(items: { product_id: string | null; quantity: number }[], products: Product[], quantities: Record<string, number>) {
  let adjusted = 0;
  const requested = new Map<string, number>();
  for (const item of items) {
    if (!item.product_id) { adjusted++; continue; }
    requested.set(item.product_id, (requested.get(item.product_id) ?? 0) + item.quantity);
  }
  const lines: { product: Product; quantity: number }[] = [];
  for (const [id, quantity] of requested) {
    const product = products.find((p) => p.id === id);
    if (!product || product.stock <= 0) { adjusted++; continue; }
    const existing = quantities[id] ?? 0;
    const added = Math.min(quantity, Math.max(0, product.stock - existing));
    if (added < quantity) adjusted++;
    if (added > 0) lines.push({ product, quantity: existing + added });
  }
  return { lines, adjusted };
}

export const KAMPALA_AREAS = DISTANCE_TIERS.flatMap((tier) => tier.areas.split(", ").map((name) => ({ name, tier: tier.id })));
export function areaTier(name: string): DistanceTierId | undefined {
  return KAMPALA_AREAS.find((area) => area.name === name)?.tier;
}

export function orderInstructions(note: string, lines: { title: string; unit: string; instruction?: string }[]): string {
  return [note.trim(), ...lines.filter((l) => l.instruction?.trim()).map((l) => `${l.title} (${l.unit}): ${l.instruction?.trim()}`)].filter(Boolean).join("\n");
}

export function orderStage(status: string): number {
  const stages: Record<string, number> = { confirmed: 0, packing: 1, preparing: 1, out_for_delivery: 2, ready_for_pickup: 2, delivered: 3, collected: 3, completed: 3 };
  return stages[status] ?? 0;
}