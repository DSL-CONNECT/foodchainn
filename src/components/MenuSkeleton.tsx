export function MenuItemSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border/60 bg-card shadow-[var(--shadow-card)]">
      <div className="aspect-[4/3] skeleton-shimmer" />
      <div className="p-5 space-y-3">
        <div className="h-4 w-3/4 rounded-full skeleton-shimmer" />
        <div className="h-3 w-full rounded-full skeleton-shimmer opacity-70" />
        <div className="h-3 w-2/3 rounded-full skeleton-shimmer opacity-70" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-20 rounded-full skeleton-shimmer" />
          <div className="h-9 w-20 rounded-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function MenuGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <MenuItemSkeleton key={i} />
      ))}
    </div>
  );
}