import { Button } from "@/components/ui/button";
import { RefreshCw, Clock, Trash2, UserPlus } from "lucide-react";
import { ReactNode } from "react";

interface ActionButtonConfig {
  icon: ReactNode;
  label: string;
}

export function ActionButton({ icon, label }: ActionButtonConfig) {
  return (
    <Button variant="outline" size="sm" className="gap-2">
      {icon}
      {label}
    </Button>
  );
}

export function ActionButtonGroup() {
  const actions: ActionButtonConfig[] = [
    { icon: <RefreshCw className="h-4 w-4" />, label: "F5 - Cambiar" },
    { icon: <Clock className="h-4 w-4" />, label: "F6 - Pendiente" },
    { icon: <Trash2 className="h-4 w-4" />, label: "Eliminar" },
    { icon: <UserPlus className="h-4 w-4" />, label: "Asignar cliente" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ icon, label }) => (
        <ActionButton key={label} icon={icon} label={label} />
      ))}
    </div>
  );
}
