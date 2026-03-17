import { TableHeader, TableRow, TableHead } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

export interface ProductTableHeaderProps {
  isAllSelected: boolean;
  onToggleSelectAll: () => void;
}

export function ProductTableHeader() {
  return (
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead className="w-10">
          <Checkbox aria-label="Seleccionar todos" />
        </TableHead>
        <TableHead className="w-[150px]">Código de Barras</TableHead>
        <TableHead>Descripción del Producto</TableHead>
        <TableHead className="text-right w-[120px]">Precio Venta</TableHead>
        <TableHead className="text-center w-20">Cant.</TableHead>
        <TableHead className="text-right w-[120px]">Importe</TableHead>
        <TableHead className="text-center w-[100px]">Existencia</TableHead>
      </TableRow>
    </TableHeader>
  );
}
