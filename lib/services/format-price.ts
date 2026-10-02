import type { PriceType } from "@/lib/services/types";

export function formatPrice(
  price: number | null,
  priceType: PriceType | null,
): string | null {
  if (price == null) {
    return null;
  }

  const amount = `$${price}`;

  switch (priceType) {
    case "Starting At":
      return `Starting at ${amount}`;
    case "Starting At / Per Hour":
      return `Starting at ${amount} per hour`;
    case "Service Price / Per Hour":
      return `${amount} per hour`;
    case "Service Price":
    case null:
      return amount;
  }
}

export function sharedPriceLabel(
  prices: readonly { price: number | null; priceType: PriceType | null }[],
): string | null {
  const labels = prices.map((entry) => formatPrice(entry.price, entry.priceType));
  if (labels.length === 0) {
    return null;
  }

  const first = labels[0];
  return labels.every((label) => label === first) ? first : null;
}
