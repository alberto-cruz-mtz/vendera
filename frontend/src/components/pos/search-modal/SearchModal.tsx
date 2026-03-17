import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SearchProductTable } from "./SearchProductTable";
import useProductSearch from "./useProductSearch";

interface SearchModalProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const {
    products,
    searchError,
    handleSearchChange,
    handleRowClick,
    handleKeyboardNavigation,
    rowClassName,
  } = useProductSearch(open, onOpenChange);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger />
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Buscar Producto</DialogTitle>
        </DialogHeader>

        <Input
          onChange={handleSearchChange}
          placeholder="Buscar por nombre"
          className="w-full"
          aria-label="Buscar producto por nombre"
        />

        {searchError !== null && (
          <p role="alert" className="text-sm text-destructive">
            {searchError}
          </p>
        )}

        <SearchProductTable
          products={products}
          onKeyDown={handleKeyboardNavigation}
          onRowClick={handleRowClick}
          rowClassName={rowClassName}
        />
      </DialogContent>
    </Dialog>
  );
}
