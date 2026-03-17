export function ProductCountBadge({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center font-bold">
        {count}
      </span>
      <span className="text-muted-foreground">
        Productos en la venta actual
      </span>
    </div>
  );
}
