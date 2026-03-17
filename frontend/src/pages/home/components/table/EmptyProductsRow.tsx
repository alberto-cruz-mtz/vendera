import { TableRow, TableCell } from "@/components/ui/table";

export interface EmptyProductsRowProps {
  columnCount: number;
}

export function EmptyProductsRow({ columnCount }: EmptyProductsRowProps) {
  return (
    <TableRow>
      <TableCell
        colSpan={columnCount}
        className="h-32 text-center text-muted-foreground"
      >
        No hay productos en la venta actual
      </TableCell>
    </TableRow>
  );
}
