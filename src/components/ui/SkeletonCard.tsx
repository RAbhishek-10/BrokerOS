export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`tag-card p-4 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 animate-pulse rounded-full bg-secondary" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/3 animate-pulse rounded bg-secondary" />
          <div className="h-3 w-1/4 animate-pulse rounded bg-secondary" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full animate-pulse rounded bg-secondary" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-secondary" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-10 flex-1 animate-pulse rounded bg-secondary" />
        <div className="h-10 flex-1 animate-pulse rounded bg-secondary" />
      </div>
    </div>
  );
}

export function LeadRowSkeleton() {
  return (
    <div className="tag-card relative flex items-center gap-4 px-4 py-4">
      <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-secondary" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-4 w-32 animate-pulse rounded bg-secondary" />
          <div className="h-3 w-24 animate-pulse rounded bg-secondary" />
          <div className="h-4 w-16 animate-pulse rounded-full bg-secondary" />
        </div>
        <div className="h-3 w-64 animate-pulse rounded bg-secondary" />
      </div>
      <div className="hidden h-8 w-10 animate-pulse rounded-md bg-secondary sm:block" />
    </div>
  );
}

export function PropertyCardSkeleton() {
  return (
    <article className="tag-card relative overflow-hidden">
      <div className="aspect-[16/9] w-full animate-pulse bg-secondary" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-5 w-3/4 animate-pulse rounded bg-secondary" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-secondary" />
          </div>
          <div className="h-6 w-20 animate-pulse rounded bg-secondary" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <div className="h-5 w-14 animate-pulse rounded-sm bg-secondary" />
          <div className="h-5 w-16 animate-pulse rounded-sm bg-secondary" />
          <div className="h-5 w-20 animate-pulse rounded-sm bg-secondary" />
        </div>
      </div>
    </article>
  );
}
