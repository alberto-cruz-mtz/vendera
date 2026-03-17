import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ActionButtonGroup } from "./ActionButton";
import { PaymentSummary } from "./PaymentSummary";
import { ProductCountBadge } from "./ProductCountBadge";
import { BottomPanelProps } from "../types";

export function LeftPanel({ total, productCount }: BottomPanelProps) {
  return (
    <Card className="flex-1 py-3 gap-0">
      <CardContent className="py-1">
        <div className="flex flex-col gap-2">
          <ProductCountBadge count={productCount} />
          <ActionButtonGroup />
          <Separator />
          <PaymentSummary total={total} />
        </div>
      </CardContent>
    </Card>
  );
}
