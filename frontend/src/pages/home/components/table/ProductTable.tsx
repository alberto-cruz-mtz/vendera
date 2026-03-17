import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table } from "@/components/ui/table";
import { ProductTableBody } from "./ProductTableBody";
import { ProductTableHeader } from "./ProductTableHeader";
import { TicketBadge } from "./TicketBadge";
import { Product } from "@/components/pos/search-modal/mock-data";

interface ProductTableProps {
  products: Product[];
  ticketNumber: number;
}

export function ProductTable({ products, ticketNumber }: ProductTableProps) {
  return (
    <>
      <TicketBadge ticketNumber={ticketNumber} />
      <ScrollArea className="h-60 rounded-md border">
        <Card className="p-0 border-0">
          <CardContent className="flex-1 p-0">
            <Table>
              <ProductTableHeader />
              <ProductTableBody products={products} />
            </Table>
          </CardContent>
        </Card>
      </ScrollArea>
    </>
  );
}
