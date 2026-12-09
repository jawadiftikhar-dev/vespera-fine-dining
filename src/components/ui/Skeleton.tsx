import { cn } from '../../lib/format'

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton', className)} aria-hidden="true" />
}

export function ProductSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} aria-hidden="true">
          <Skeleton className={cn('w-full', i % 3 === 1 ? 'aspect-[1/1]' : 'aspect-[4/5]')} />
          <Skeleton className="mt-4 h-3 w-24" />
          <Skeleton className="mt-3 h-6 w-3/4" />
          <Skeleton className="mt-2 h-3 w-full" />
        </div>
      ))}
    </div>
  )
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-6 border-t border-ink/10 py-7">
          <Skeleton className="h-10 w-10 shrink-0" />
          <div className="flex-1">
            <Skeleton className="h-5 w-2/5" />
            <Skeleton className="mt-3 h-3 w-3/5" />
          </div>
          <Skeleton className="hidden h-14 w-20 sm:block" />
        </div>
      ))}
    </div>
  )
}
