export interface BottomPanelProps {
  total: number;
  productCount: number;
}

export interface PaymentSummaryItem {
  label: string;
  amount: number;
  highlighted?: boolean;
}
