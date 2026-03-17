import { TableRow, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { calculateLineTotal, formatCurrency } from "./helpers";
import { Product } from "@/components/pos/search-modal/mock-data";

export interface ProductRowProps {
  product: Product;
}
export function ProductRow({ product }: ProductRowProps) {
  const lineTotal = calculateLineTotal(product.price, product.stock);

  return (
    <TableRow key={product.id}>
      <TableCell>
        <Checkbox aria-label={`Seleccionar ${product.name}`} />
      </TableCell>
      <TableCell className="font-mono text-sm">{product.barcode}</TableCell>
      <TableCell className="font-medium">{product.name}</TableCell>
      <TableCell className="text-right">
        {formatCurrency(product.price)}
      </TableCell>
      <TableCell className="text-center font-medium">{product.stock}</TableCell>
      <TableCell className="text-right font-semibold">
        {formatCurrency(lineTotal)}
      </TableCell>
      <TableCell className="text-center text-muted-foreground">
        {product.stock}
      </TableCell>
    </TableRow>
  );
}
