import { describe, expect, it } from "vitest";
import { deliveryAddress, DELIVERY_ADDRESS_LIMIT } from "./delivery-address";
import { areaTier } from "./shopping";
import { computeTotals } from "./store";

describe("neighbourhood checkout", () => {
  it.each([
    ["Old Kampala", 3500],
    ["Kololo", 6500],
    ["Ntinda", 10000],
    ["Naalya", 15000],
  ] as const)("uses the existing fee for %s", (area, expected) => {
    const tier = areaTier(area);
    expect(tier).toBeDefined();
    expect(computeTotals({ subtotal: 20000, fulfillment: "delivery", tier, slot: "morning" }).deliveryFee).toBe(expected);
  });
  it("keeps pickup free even when a neighbourhood was selected", () => {
    expect(computeTotals({ subtotal: 20000, fulfillment: "pickup", tier: areaTier("Naalya"), slot: "morning" }).deliveryFee).toBe(0);
  });
  it("preserves the neighbourhood, address and rider landmark", () => {
    expect(deliveryAddress(" Kololo ", " Plot 12 ", " Blue gate ")).toBe("Kololo, Plot 12, Landmark: Blue gate");
  });
  it("does not require a landmark", () => {
    expect(deliveryAddress("Mengo", "Plot 7", " ")).toBe("Mengo, Plot 7");
  });
  it("preserves the existing 200-character address limit without silently cutting details", () => {
    expect(DELIVERY_ADDRESS_LIMIT).toBe(200);
    expect(deliveryAddress("Kololo", "a".repeat(190), "Blue gate").length).toBeGreaterThan(DELIVERY_ADDRESS_LIMIT);
  });
  it("does not silently assign an unknown neighbourhood a tier", () => {
    expect(areaTier("Other area")).toBeUndefined();
  });
});