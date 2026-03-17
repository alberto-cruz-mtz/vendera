import { buildPaymentSummaryItems, formatCurrency } from "../helpers";
import { PaymentSummaryItem } from "../types";

export function PaymentSummaryEntry({
  label,
  amount,
  highlighted,
}: PaymentSummaryItem) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className={highlighted ? "font-semibold text-primary" : "font-medium"}>
        {formatCurrency(amount)}
      </p>
    </div>
  );
}

export function PaymentSummary({ total }: { total: number }) {
  const summaryItems = buildPaymentSummaryItems(total);

  return (
    <div className="flex flex-wrap gap-6 text-sm">
      {summaryItems.map((item) => (
        <PaymentSummaryEntry key={item.label} {...item} />
      ))}
    </div>
  );
}
