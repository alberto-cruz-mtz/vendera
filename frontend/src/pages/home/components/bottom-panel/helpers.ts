import { PaymentSummaryItem } from "./types";

export const CURRENCY_FORMATTER = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
});

export const CHANGE_AMOUNT = 0;

// ---------------------------------------------------------------------------
// Pure utility export functions
// ---------------------------------------------------------------------------

export function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return CURRENCY_FORMATTER.format(0);
  return CURRENCY_FORMATTER.format(value);
}

export function buildPaymentSummaryItems(total: number): PaymentSummaryItem[] {
  return [
    { label: "Total:", amount: total, highlighted: true },
    { label: "Pagó Con:", amount: total },
    { label: "Cambio:", amount: CHANGE_AMOUNT },
  ];
}
