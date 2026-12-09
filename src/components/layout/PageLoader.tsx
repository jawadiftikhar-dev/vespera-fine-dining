import { StarMark } from '../ui/Eyebrow'

export function PageLoader() {
  return (
    <div className="flex min-h-[70vh] items-center bg-ivory pb-16 pt-32" role="status" aria-live="polite" aria-busy="true">
      <div className="container-editorial">
        <div className="flex items-center gap-3">
          <StarMark className="h-3 w-3 text-gold" />
          <p className="eyebrow text-olive">Vespera</p>
        </div>
        <div className="mt-8 h-px w-full bg-ink/10">
          <div className="h-px w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>
        <div className="mt-10 max-w-xl">
          <div className="skeleton h-12 w-4/5" />
          <div className="skeleton mt-4 h-12 w-3/5" />
          <div className="skeleton mt-8 h-3 w-full" />
          <div className="skeleton mt-3 h-3 w-11/12" />
        </div>
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  )
}
