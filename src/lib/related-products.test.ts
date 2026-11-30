import { describe, expect, it } from "vitest";
import { selectRelatedProducts } from "./related-products";

describe("related products", () => {
  const current = { id: "bread", title: "Bread", category: "bakery", stock: 5 };
  it("includes distinct products and complementary departments rather than pack duplicates", () => {
    const result = selectRelatedProducts(current, [
      { id: "milk", title: "Milk", category: "beverages", stock: 8 },
      { id: "bread-2", title: "Bread", category: "bakery", stock: 5 },
      { id: "cake", title: "Cake", category: "bakery", stock: 5 },
      { id: "cake-2", title: "Cake", category: "bakery", stock: 6 },
      { id: "donut", title: "Donut", category: "bakery", stock: 0 },
    ]);
    expect(result.map((p) => p.id)).toEqual(["cake", "milk"]);
  });
  it("limits recommendations to sixteen items", () => {
    const candidates = Array.from({ length: 20 }, (_, i) => ({ id: `item-${i}`, title: `Item ${i}`, category: "bakery", stock: 1 }));
    expect(selectRelatedProducts(current, candidates)).toHaveLength(16);
  });
});