import { Star } from 'lucide-react'
import { cn } from '../../lib/format'

interface StarRatingProps {
  value: number
  onChange?: (value: number) => void
  size?: number
  className?: string
  dark?: boolean
  label?: string
}

export function StarRating({ value, onChange, size = 14, className, dark, label }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5]
  if (!onChange) {
    return (
      <div className={cn('flex items-center gap-1', className)} role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
        {stars.map((star) => (
          <Star
            key={star}
            size={size}
            strokeWidth={1.2}
            className={star <= Math.round(value) ? 'fill-gold text-gold' : dark ? 'text-ivory/60' : 'text-ink/20'}
            aria-hidden="true"
          />
        ))}
      </div>
    )
  }
  return (
    <div className={cn('flex items-center gap-1.5', className)} role="group" aria-label={label ?? 'Rate your evening'}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          aria-label={`${star} star${star === 1 ? '' : 's'}`}
          aria-pressed={value === star}
          className="p-1 transition-transform duration-300 hover:scale-110"
        >
          <Star
            size={size}
            strokeWidth={1.2}
            className={star <= value ? 'fill-gold text-gold' : 'text-ink/25'}
            aria-hidden="true"
          />
        </button>
      ))}
    </div>
  )
}
