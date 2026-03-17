import { Badge } from "@/components/ui/badge";
import {
  Layers,
  FileBox,
  Search,
  Tags,
  ArrowDownToLine,
  ArrowUpFromLine,
  Trash2,
  ScanLine,
  LucideProps,
} from "lucide-react";
import { ForwardRefExoticComponent, ReactNode, RefAttributes } from "react";

export type ActionShortcut =
  | "INS"
  | "CTRL+P"
  | "F10"
  | "F11"
  | "F7"
  | "F8"
  | "DEL"
  | "F9";

interface Action {
  label: string;
  icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  shortcut: ActionShortcut;
}

const actions: Action[] = [
  { label: "INS Varios", icon: Layers, shortcut: "INS" },
  { label: "CTRL+P Art. Común", icon: FileBox, shortcut: "CTRL+P" },
  { label: "F10 Buscar", icon: Search, shortcut: "F10" },
  { label: "F11 Mayoreo", icon: Tags, shortcut: "F11" },
  { label: "F7 Entradas", icon: ArrowDownToLine, shortcut: "F7" },
  { label: "F8 Salidas", icon: ArrowUpFromLine, shortcut: "F8" },
  { label: "DEL Borrar Art.", icon: Trash2, shortcut: "DEL" },
  { label: "F9 Verificador", icon: ScanLine, shortcut: "F9" },
];

export interface ActionButtonsProps {
  onAction?: Partial<Record<ActionShortcut, () => void>>;
}

export function ActionButtons({ onAction }: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => {
        const handleClick = onAction ? onAction[action.shortcut] : undefined;
        const Icon = action.icon;
        return (
          <Badge
            key={action.shortcut}
            onClick={handleClick}
            onKeyDown={(event) => {
              if (event.key === action.shortcut) {
                handleClick?.();
              }
            }}
            variant="outline"
            className="cursor-pointer hover:bg-secondary/80 px-3 py-1.5 gap-2 text-xs font-normal transition-colors rounded-md"
          >
            <Icon className="h-3 w-3" />
            {action.label}
          </Badge>
        );
      })}
    </div>
  );
}
