type RelatedItem = { id: string; title: string; category: string; stock: number };

export const RELATED_DEPARTMENTS: Record<string, string[]> = {
  bakery: ["beverages", "groceries"],
  beverages: ["bakery", "groceries"],
  groceries: ["beverages", "kitchenware"],
  kitchenware: ["groceries", "household"],
  household: ["kitchenware", "groceries"],
  toys: ["household", "beverages"],
};

// Prefer different items, not five sizes of the same item; same department first.
export function selectRelatedProducts<T extends RelatedItem>(product: RelatedItem, candidates: T[], limit = 16): T[] {
  const seen = new Set([product.title.toLowerCase()]);
  return [...candidates]
    .filter((p) => p.id !== product.id && p.stock > 0)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .filter((p) => {
      const key = p.title.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}