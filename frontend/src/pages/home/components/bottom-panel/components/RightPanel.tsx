import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Banknote } from "lucide-react";
import { CheckoutTotalDisplay, CheckoutSecondaryActions } from "./Checkout";

export function RightPanel({ total }: { total: number }) {
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <Button size="lg" className="flex-1 h-14 text-lg gap-2">
            <Banknote className="h-5 w-5" />
            F12 - Cobrar
          </Button>
          <CheckoutTotalDisplay total={total} />
        </div>
        <CheckoutSecondaryActions />
      </CardContent>
    </Card>
  );
}
