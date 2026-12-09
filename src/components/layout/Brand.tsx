import { Link } from 'react-router-dom'
import { cn } from '../../lib/format'
import { StarMark } from '../ui/Eyebrow'

export function Brand({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      to="/"
      className={cn('group inline-flex flex-col leading-none', light ? 'text-ivory' : 'text-ink', className)}
    >
      <span className="flex items-center gap-2">
        <StarMark className="h-3 w-3 shrink-0 text-gold transition-transform duration-700 group-hover:rotate-90" />
        <span className="font-display text-[23px] font-medium tracking-[0.2em] md:text-[25px]">VESPERA</span>
      </span>
      <span className={cn('mt-1 pl-5 text-[7px] font-medium uppercase tracking-[0.3em]', light ? 'text-ivory/60' : 'text-ink-muted')}>
        Copenhagen · Fine dining
      </span>
    </Link>
  )
}
