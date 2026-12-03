export function deliveryAddress(area: string, address: string, landmark: string): string {
  return [area.trim(), address.trim(), landmark.trim() ? `Landmark: ${landmark.trim()}` : ""]
    .filter(Boolean)
    .join(", ");
}

export const DELIVERY_ADDRESS_LIMIT = 200;