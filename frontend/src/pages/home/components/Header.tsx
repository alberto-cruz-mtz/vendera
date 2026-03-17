import { Button } from "@/components/ui/button";
import { LogOut, Monitor, User } from "lucide-react";

export function Header() {
  return (
    <header className="bg-background border-b px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Monitor className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Punto de Venta</h1>
          <p className="text-xs text-muted-foreground">Sistema POS v1.0</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          <div className="bg-muted p-2 rounded-full">
            <User className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Le atiende:</p>
            <p className="font-medium">Administrador de la Tienda</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <LogOut className="h-4 w-4" />
          Salir
        </Button>
      </div>
    </header>
  );
}
