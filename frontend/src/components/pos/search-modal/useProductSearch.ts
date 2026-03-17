import useDebounce from "@/hooks/useDebounce";
import {
  ChangeEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { Product } from "./mock-data";
import {
  isValidProductIndex,
  nextIndex,
  previousIndex,
  searchProductsByName,
} from "./search";
import { useFetchProduct } from "@/context/fetch-product-context";

const DEBOUNCE_DELAY_MS = 300;
const NO_SELECTION = -1;

export default function useProductSearch(
  isOpen: boolean,
  onOpenChange?: (open: boolean) => void,
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedIndex, setSelectedIndex] = useState<number>(NO_SELECTION);
  const [searchError, setSearchError] = useState<string | null>(null);
  const { onProductSelected } = useFetchProduct();

  const debouncedTerm = useDebounce<string>(searchTerm, DEBOUNCE_DELAY_MS);

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts(): Promise<void> {
      setSearchError(null);
      try {
        const results = await searchProductsByName(debouncedTerm);
        if (!cancelled) setProducts(results);
      } catch (error) {
        if (!cancelled) {
          setSearchError("Error al buscar productos. Intenta de nuevo.");
          setProducts([]);
        }
      }
    }

    void fetchProducts();
    return () => {
      cancelled = true;
    };
  }, [debouncedTerm]);

  useEffect(() => {
    setSelectedIndex(NO_SELECTION);
    setProducts([]);
    setSearchTerm("");
    setSearchError(null);
  }, [isOpen]);

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>): void => {
      setSearchTerm(event.target.value);
    },
    [],
  );

  const handleRowClick = useCallback(
    (index: number): void => {
      if (!isValidProductIndex(index, products)) return;
      setSelectedIndex(index);
    },
    [products],
  );

  const handleKeyboardNavigation = useCallback(
    (event: KeyboardEvent<HTMLTableSectionElement>): void => {
      if (products.length === 0) return;

      const keyHandlers: Record<string, () => void> = {
        ArrowDown: () => {
          event.preventDefault();
          setSelectedIndex((prev) =>
            nextIndex(prev === NO_SELECTION ? -1 : prev, products.length),
          );
        },
        ArrowUp: () => {
          event.preventDefault();
          setSelectedIndex((prev) =>
            prev === NO_SELECTION ? NO_SELECTION : previousIndex(prev),
          );
        },
        Enter: () => {
          if (!isValidProductIndex(selectedIndex, products)) return;
          const selectedProduct = products[selectedIndex];
          onProductSelected(selectedProduct);
          onOpenChange?.(false);
        },
      };

      const handler = keyHandlers[event.key];
      handler?.();
    },
    [products, selectedIndex],
  );

  const rowClassName = useCallback(
    (index: number): string | undefined =>
      index === selectedIndex ? "bg-primary/10 hover:bg-primary/20" : undefined,
    [selectedIndex],
  );

  return {
    products,
    searchTerm,
    searchError,
    handleSearchChange,
    handleRowClick,
    handleKeyboardNavigation,
    rowClassName,
  };
}
