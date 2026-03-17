import { Product } from "@/components/pos/search-modal/mock-data";

export const CURRENCY_FORMATTER = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

export const TABLE_COLUMN_COUNT = 7;

export function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return CURRENCY_FORMATTER.format(0);
  return CURRENCY_FORMATTER.format(value);
}

export function calculateLineTotal(price: number, quantity: number): number {
  return price * quantity;
}

export function buildUpdatedSelection(
  previous: Set<string>,
  productId: string,
): Set<string> {
  const next = new Set(previous);
  if (next.has(productId)) {
    next.delete(productId);
  } else {
    next.add(productId);
  }
  return next;
}

export function buildAllSelectedSet(items: Product[]): Set<string> {
  return new Set(items.map((item) => item.barcode));
}

export function areAllProductsSelected(
  selectedProducts: Set<string>,
  items: Product[],
): boolean {
  return items.length > 0 && selectedProducts.size === items.length;
}
