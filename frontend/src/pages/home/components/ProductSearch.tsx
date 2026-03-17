import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Barcode, Plus } from "lucide-react";

export function ProductSearch() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary/10 p-2 rounded-lg">
        <Barcode className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <Input
          type="text"
          placeholder="Código del Producto..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="text-lg"
        />
      </div>
      <Button className="px-6 gap-2">
        <div className="bg-white/10 rounded-full p-1">
          <Plus className="h-5 w-5" />
        </div>
        ENTER - Agregar Producto
      </Button>
    </div>
  );
}
