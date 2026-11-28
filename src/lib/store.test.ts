import { describe, expect, it } from "vitest";
import { computeTotals, discountPercent, formatUGX } from "./store";

describe("pricing rules", () => {
  it("formats shillings with commas", () => expect(formatUGX(15000)).toBe("UGX 15,000"));
  it("charges the 3–7 km tier fee", () =>
    expect(computeTotals({ subtotal: 40000, fulfillment: "delivery", tier: "3-7", slot: "morning" }).total).toBe(46500));
  it("charges 15,000 beyond 12 km", () =>
    expect(computeTotals({ subtotal: 20000, fulfillment: "delivery", tier: "12+", slot: "evening" }).deliveryFee).toBe(15000));
  it("adds 5,000 for express delivery", () =>
    expect(computeTotals({ subtotal: 20000, fulfillment: "delivery", tier: "0-3", slot: "express" }).total).toBe(28500));
  it("pickup is free", () =>
    expect(computeTotals({ subtotal: 20000, fulfillment: "pickup", slot: "morning" }).total).toBe(20000));
  it("waives delivery over the free-delivery threshold", () =>
    expect(computeTotals({ subtotal: 100000, fulfillment: "delivery", tier: "7-12", slot: "morning" }).deliveryFee).toBe(0));
  it("computes discount percent", () => expect(discountPercent(8500, 10000)).toBe(15));
});
