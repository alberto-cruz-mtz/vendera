import { useEffect, useState } from "react";
import {
  Header,
  ProductSearch,
  ActionButtons,
  ProductTable,
  BottomPanel,
  Navigation,
} from "./components";
import SearchModal from "@/components/pos/search-modal/SearchModal";
import { Product } from "@/components/pos/search-modal/mock-data";
import { useFetchProduct } from "@/context/fetch-product-context";

export default function Home() {
  const [activeTab, setActiveTab] = useState("ventas");
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [productList, setProductList] = useState<Product[]>([]);
  const { productSelected, cleanValue } = useFetchProduct();

  const ticketNumber = 22;

  useEffect(() => {
    if (!productSelected) return;

    setProductList((prev) => [...prev, productSelected]);
  }, [productSelected]);

  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <section className="flex-1 px-2 py-1 flex flex-col gap-2">
        <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-1">
          <h2 className="text-xs font-semibold text-primary">
            VENTA - Ticket {ticketNumber}
          </h2>
        </div>

        <ProductSearch />
        <ActionButtons onAction={{ F10: () => setSearchModalOpen(true) }} />
        <ProductTable products={productList} ticketNumber={ticketNumber} />
      </section>

      <BottomPanel total={0} productCount={0} />

      <SearchModal open={searchModalOpen} onOpenChange={setSearchModalOpen} />
    </main>
  );
}
