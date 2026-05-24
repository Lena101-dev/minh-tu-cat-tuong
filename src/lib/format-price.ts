/**
 * Format an integer VND amount as a locale-aware string.
 *
 * Used only by ProductCard, cart, and PDP — NEVER by NewProductCard*
 * (those have no price field by design).
 *
 * @example
 *   formatPriceVnd(120000) // "120.000 ₫"
 */
export function formatPriceVnd(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}
