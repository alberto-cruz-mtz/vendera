import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  CreditCard,
  Users,
  Package,
  Warehouse,
  Truck,
  Settings,
  FileText,
  Scissors,
  BarChart3,
} from "lucide-react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "ventas", label: "F1 Ventas", icon: ShoppingCart },
  { id: "creditos", label: "F2 Créditos", icon: CreditCard },
  { id: "clientes", label: "Clientes", icon: Users },
  { id: "productos", label: "F3 Productos", icon: Package },
  { id: "inventario", label: "F4 Inventario", icon: Warehouse },
  { id: "compras", label: "Compras", icon: Truck },
  { id: "configuracion", label: "Configuración", icon: Settings },
  { id: "facturas", label: "Facturas", icon: FileText },
  { id: "corte", label: "Corte", icon: Scissors },
  { id: "reportes", label: "Reportes", icon: BarChart3 },
];

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="bg-background border-b px-4 py-2">
      <div className="flex items-center gap-1 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              size="sm"
              className={`gap-2 shrink-0 ${
                isActive ? "" : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
