// Store-wide constants and pure pricing rules for CostMart.
export const STORE = {
  name: "CostMart Supermarket",
  address: "Opposite Gaddafi National Mosque, Old Kampala, Uganda",
  shortAddress: "Opposite Gaddafi Mosque, Old Kampala",
  hours: "Mon–Sun 7:00 AM – 11:00 PM",
  phone: "+256 777 680 245",
  phoneHref: "tel:+256777680245",
  whatsapp: "+256 772 976 628",
  whatsappHref: "https://wa.me/256772976628",
};

export const FREE_DELIVERY_THRESHOLD = 100_000;
export const EXPRESS_FEE = 5_000;

export const DISTANCE_TIERS = [
  { id: "0-3", label: "0 – 3 km", areas: "Old Kampala, City Center, Nakasero", fee: 3_500 },
  { id: "3-7", label: "3 – 7 km", areas: "Kamwokya, Kololo, Mengo, Rubaga", fee: 6_500 },
  { id: "7-12", label: "7 – 12 km", areas: "Ntinda, Nakawa, Makindye, Kansanga", fee: 10_000 },
  { id: "12+", label: "12+ km", areas: "Naalya, Kyanja, Entebbe Road outskirts", fee: 15_000 },
] as const;
export type DistanceTierId = (typeof DISTANCE_TIERS)[number]["id"];

export const TIME_SLOTS = [
  { id: "morning", label: "Morning (8:00 AM – 11:00 AM)" },
  { id: "midday", label: "Mid-Day (11:00 AM – 2:00 PM)" },
  { id: "afternoon", label: "Afternoon (2:00 PM – 5:00 PM)" },
  { id: "evening", label: "Evening (5:00 PM – 8:30 PM)" },
  { id: "express", label: "Express Rush (within 60–90 mins, +UGX 5,000)" },
] as const;
export type TimeSlotId = (typeof TIME_SLOTS)[number]["id"];

export const PAYMENT_METHODS = [
  { id: "mtn", label: "MTN Mobile Money", hint: "You'll get a payment prompt on your MTN line" },
  { id: "airtel", label: "Airtel Money", hint: "You'll get a payment prompt on your Airtel line" },
  { id: "cash", label: "Cash on Delivery / Pay at Pickup", hint: "Pay when you receive your order" },
] as const;
export type PaymentMethodId = (typeof PAYMENT_METHODS)[number]["id"];

export function formatUGX(n: number): string {
  return `UGX ${Math.round(n).toLocaleString("en-US")}`;
}

export function discountPercent(price: number, compareAt: number | null | undefined): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/** Delivery fee shown in the basket before an area is chosen: cheapest tier, waived over the threshold. */
export function estimatedDeliveryFee(subtotal: number): number {
  if (subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return DISTANCE_TIERS[0].fee;
}

export function computeTotals(input: {
  subtotal: number;
  fulfillment: "delivery" | "pickup";
  tier?: DistanceTierId | undefined;
  slot: TimeSlotId;
}) {
  const { subtotal, fulfillment, tier, slot } = input;
  let deliveryFee = 0;
  if (fulfillment === "delivery") {
    const t = DISTANCE_TIERS.find((d) => d.id === tier) ?? DISTANCE_TIERS[0];
    deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : t.fee;
  }
  const expressFee = fulfillment === "delivery" && slot === "express" ? EXPRESS_FEE : 0;
  return { subtotal, deliveryFee, expressFee, total: subtotal + deliveryFee + expressFee };
}
