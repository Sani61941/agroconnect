export function Skeleton({ className = '' }) {
  return <div className={`bg-forest-palesage/60 rounded-lg animate-pulse-soft ${className}`} />
}

export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="rounded-2xl border border-border bg-cream-soft p-4 space-y-3">
      <Skeleton className="h-4 w-1/3" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-3 w-full" />
      ))}
    </div>
  )
}
