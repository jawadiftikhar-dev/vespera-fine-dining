import { ArrowUpRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ShopItem } from '../../types'
import { cn, formatPrice } from '../../lib/format'
import { buildCartLine, defaultSelections } from '../../lib/commerce'
import { useStore } from '../../context/StoreContext'
import { Img } from '../ui/Img'
import { WishlistButton } from '../ui/WishlistButton'

const aspects = ['aspect-[4/5]', 'aspect-[1/1]', 'aspect-[3/4]', 'aspect-[5/4]', 'aspect-[4/5]', 'aspect-[6/5]']

export function ProductCard({ item, index = 0 }: { item: ShopItem; index?: number }) {
  const { addToCart } = useStore()
  const quickAdd = () => {
    const selections = defaultSelections(item)
    const line = buildCartLine(item, selections, [], 1, '')
    addToCart(line)
  }

  return (
    <article className="group relative">
      <Link to={`/order/${item.slug}`} data-cursor-label="View" className="block">
        <div className={cn('relative overflow-hidden bg-stone', aspects[index % aspects.length])}>
          <Img
            name={item.image}
            alt={item.name}
            className="h-full w-full"
            imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.035]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-4 top-4 flex items-center gap-2 bg-ivory/90 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.18em] text-ink">
            <span className="h-1 w-1 bg-gold" aria-hidden="true" />
            {item.categoryLabel}
          </div>
          <div className="absolute bottom-4 right-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="flex h-10 w-10 items-center justify-center bg-ink text-ivory">
              <ArrowUpRight size={15} strokeWidth={1.3} />
            </span>
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link to={`/order/${item.slug}`}>
            <h3 className="font-display text-[1.35rem] leading-tight transition-colors group-hover:text-olive">{item.name}</h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 max-w-sm text-[12px] leading-relaxed text-ink-muted">{item.description}</p>
          <p className="mt-3 text-[12px] font-semibold tracking-wide text-olive">{formatPrice(item.price)}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <WishlistButton slug={item.slug} name={item.name} />
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Add ${item.name} to bag`}
            className="flex h-9 w-9 items-center justify-center border border-ink/15 bg-ivory text-ink-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <Plus size={15} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </article>
  )
}
