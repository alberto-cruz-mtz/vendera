import { Product } from "@/components/pos/search-modal/mock-data";
import { createContext, useContext } from "react";

interface FetchProductContextValue {
  productSelected: Product | null;
  onProductSelected: (product: Product | null) => void;
  cleanValue?: () => void;
}

export const FetchProductContext = createContext<FetchProductContextValue>({
  productSelected: null,
  onProductSelected: (product) => {},
  cleanValue: () => {},
});

export function useFetchProduct() {
  const context = useContext(FetchProductContext);

  if (!context) {
    throw new Error("context must be used within a ProductSearchProvider");
  }

  return context;
}
