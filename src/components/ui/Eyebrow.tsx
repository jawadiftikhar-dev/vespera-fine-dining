import { cn } from '../../lib/format'

export function Eyebrow({
  children,
  className,
  line = true,
  dark = false,
}: {
  children: React.ReactNode
  className?: string
  line?: boolean
  dark?: boolean
}) {
  return (
    <span className={cn('eyebrow inline-flex items-center gap-3', dark ? 'text-ivory/65' : 'text-olive', className)}>
      {line && <span className={cn('h-px w-8', dark ? 'bg-gold/70' : 'bg-gold')} aria-hidden="true" />}
      {children}
    </span>
  )
}

export function SectionNumber({ number, label, dark = false }: { number: string; label: string; dark?: boolean }) {
  return (
    <div className={cn('flex items-baseline gap-4', dark ? 'text-ivory/60' : 'text-olive')}>
      <span className="font-display text-lg italic">{number}</span>
      <span className="h-px w-10 bg-current opacity-40" aria-hidden="true" />
      <span className="eyebrow">{label}</span>
    </div>
  )
}

export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 1.8c.6 5.9 4.3 9.6 10.2 10.2-5.9.6-9.6 4.3-10.2 10.2C11.4 16.3 7.7 12.6 1.8 12 7.7 11.4 11.4 7.7 12 1.8Z"
        fill="currentColor"
      />
    </svg>
  )
}
