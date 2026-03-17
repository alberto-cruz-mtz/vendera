import { LeftPanel } from "./components/LeftPanel";
import { RightPanel } from "./components/RightPanel";
import { BottomPanelProps } from "./types";

export function BottomPanel({ total, productCount }: BottomPanelProps) {
  return (
    <div className="flex flex-wrap gap-4 m-2">
      <LeftPanel total={total} productCount={productCount} />
      <RightPanel total={total} />
    </div>
  );
}
