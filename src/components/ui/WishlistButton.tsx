import { Heart } from 'lucide-react'
import type { MouseEvent } from 'react'
import { cn } from '../../lib/format'
import { useStore } from '../../context/StoreContext'

export function WishlistButton({
  slug,
  name,
  className,
  dark,
  size = 16,
}: {
  slug: string
  name: string
  className?: string
  dark?: boolean
  size?: number
}) {
  const { isWishlisted, toggleWishlist } = useStore()
  const active = isWishlisted(slug)
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    toggleWishlist(slug, name)
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? `Remove ${name} from your list` : `Save ${name} to your list`}
      aria-pressed={active}
      className={cn(
        'flex h-9 w-9 items-center justify-center border transition-all duration-500',
        active
          ? 'border-gold bg-gold text-ink'
          : dark
            ? 'border-ivory/25 bg-ink/20 text-ivory/70 hover:border-ivory hover:text-ivory'
            : 'border-ink/15 bg-ivory/80 text-ink-muted hover:border-ink hover:text-ink',
        className,
      )}
    >
      <Heart size={size} strokeWidth={1.4} className={active ? 'fill-ink' : ''} />
    </button>
  )
}
