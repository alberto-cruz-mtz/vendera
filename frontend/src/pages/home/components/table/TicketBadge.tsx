import { Badge } from "@/components/ui/badge";
import { Receipt } from "lucide-react";

export interface TicketBadgeProps {
  ticketNumber: number;
}

export function TicketBadge({ ticketNumber }: TicketBadgeProps) {
  return (
    <Badge className="ml-1 rounded-md">
      <Receipt className="h-4 w-4" />
      Ticket {ticketNumber}
    </Badge>
  );
}
