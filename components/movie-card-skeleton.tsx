'use client';

export function MovieCardSkeleton() {
  return (
    <div className="space-y-3 rounded-lg overflow-hidden bg-card">
      <div className="relative aspect-[2/3] w-full bg-muted animate-pulse" />
      <div className="space-y-2 p-3">
        <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
        <div className="flex justify-between">
          <div className="h-3 w-12 bg-muted rounded animate-pulse" />
          <div className="h-3 w-8 bg-muted rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function MovieCarouselSkeleton() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        <div className="h-4 w-72 bg-muted rounded animate-pulse" />
      </div>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="min-w-[calc((100%-12px)/5)]">
            <MovieCardSkeleton />
          </div>
        ))}
      </div>
    </div>
  );
}
