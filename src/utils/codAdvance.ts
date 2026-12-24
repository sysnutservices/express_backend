// Upfront Razorpay charge on a COD order: ₹500 for every unit ordered (owner
// decision 2026-12-24; it was a flat ₹500 per order before), so 5 laptops =
// ₹2,500. Capped at the order total: if the order is cheaper than its advance
// there's nothing left to collect on delivery and it's charged in full.
// The frontend's display copy is Lapshark's lib/pricing.ts getCodAdvance.
export const COD_ADVANCE_PER_UNIT = 500;

export function codAdvanceFor(items: { quantity: number }[], total: number): number {
  const units = items.reduce((sum, i) => sum + i.quantity, 0);
  return Math.min(total, units * COD_ADVANCE_PER_UNIT);
}
