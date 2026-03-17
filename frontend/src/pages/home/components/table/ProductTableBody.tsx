import { TableBody } from "@/components/ui/table";
import { EmptyProductsRow } from "./EmptyProductsRow";
import { ProductRow } from "./ProductRow";
import { TABLE_COLUMN_COUNT } from "./helpers";
import { Product } from "@/components/pos/search-modal/mock-data";

export interface ProductTableProps {
  products: Product[];
  ticketNumber: number;
}
export function ProductTableBody({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <TableBody>
        <EmptyProductsRow columnCount={TABLE_COLUMN_COUNT} />
      </TableBody>
    );
  }

  return (
    <TableBody>
      {products.map((product) => (
        <ProductRow key={product.barcode} product={product} />
      ))}
    </TableBody>
  );
}
