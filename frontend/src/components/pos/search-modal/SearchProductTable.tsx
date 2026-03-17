import type { KeyboardEvent } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Product } from "./mock-data";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface SearchProductTableProps {
  products: Product[];
  onKeyDown: (event: KeyboardEvent<HTMLTableSectionElement>) => void;
  onRowClick: (index: number) => void;
  /** Returns an optional CSS class string for the row at the given index. */
  rowClassName: (index: number) => string | undefined;
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

interface ProductRowProps {
  product: Product;
  index: number;
  onRowClick: (index: number) => void;
  rowClassName: (index: number) => string | undefined;
}

function ProductRow({
  product,
  index,
  onRowClick,
  rowClassName,
}: ProductRowProps) {
  return (
    <TableRow
      id={String(product.id)}
      key={product.barcode}
      onClick={() => onRowClick(index)}
      className={rowClassName(index)}
    >
      <TableCell>{product.barcode}</TableCell>
      <TableCell className="overflow-hidden text-ellipsis whitespace-nowrap">
        {product.name}
      </TableCell>
      <TableCell>$ {product.price.toFixed(2)}</TableCell>
      <TableCell>{product.category}</TableCell>
      <TableCell>{product.stock}</TableCell>
    </TableRow>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SearchProductTable({
  products,
  onKeyDown,
  onRowClick,
  rowClassName,
}: SearchProductTableProps) {
  return (
    <ScrollArea className="h-72 max-w-full rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Código</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Existencia</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody tabIndex={0} onKeyDown={onKeyDown}>
          {products.map((product, index) => (
            <ProductRow
              key={product.barcode}
              product={product}
              index={index}
              onRowClick={onRowClick}
              rowClassName={rowClassName}
            />
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
