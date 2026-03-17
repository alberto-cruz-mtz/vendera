import { Button } from "@/components/ui/button";
import { Printer, CalendarDays } from "lucide-react";
import { formatCurrency } from "../helpers";

export function CheckoutTotalDisplay({ total }: { total: number }) {
  return (
    <div className="text-right">
      <p className="text-4xl font-bold text-primary">{formatCurrency(total)}</p>
    </div>
  );
}

export function CheckoutSecondaryActions() {
  return (
    <div className="flex gap-2">
      <Button variant="secondary" size="sm" className="flex-1 gap-2">
        <Printer className="h-4 w-4" />
        Reimprimir Último Ticket
      </Button>
      <Button variant="secondary" size="sm" className="flex-1 gap-2">
        <CalendarDays className="h-4 w-4" />
        Ventas del día y Devoluciones
      </Button>
    </div>
  );
}
