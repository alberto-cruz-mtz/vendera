import { ReactNode, useState } from "react";
import { FetchProductContext } from "./fetch-product-context";
import { Product } from "@/components/pos/search-modal/mock-data";

interface SearchContextProviderProps {
  children: ReactNode;
}

export function FetchProductProvider({ children }: SearchContextProviderProps) {
  const [value, setValue] = useState<Product | null>(null);

  const cleanValue = () => setValue(null);

  return (
    <FetchProductContext.Provider
      value={{
        productSelected: value,
        onProductSelected: setValue,
        cleanValue,
      }}
    >
      {children}
    </FetchProductContext.Provider>
  );
}
