import { Minus, Plus } from 'lucide-react'
import { cn } from '../../lib/format'

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  className,
  compact,
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  className?: string
  compact?: boolean
}) {
  return (
    <div className={cn('inline-flex items-center border border-ink/20', className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(
          'flex items-center justify-center text-ink/70 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink/70',
          compact ? 'h-8 w-8' : 'h-10 w-10',
        )}
      >
        <Minus size={13} strokeWidth={1.4} />
      </button>
      <span
        className={cn('min-w-[2.5rem] text-center font-sans tabular-nums', compact ? 'text-[12px]' : 'text-[13px]')}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(
          'flex items-center justify-center text-ink/70 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink/70',
          compact ? 'h-8 w-8' : 'h-10 w-10',
        )}
      >
        <Plus size={13} strokeWidth={1.4} />
      </button>
    </div>
  )
}
