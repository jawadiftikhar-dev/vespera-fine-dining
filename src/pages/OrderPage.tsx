import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Truck, ShoppingBag, UtensilsCrossed } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn } from '../lib/format'
import { getProduct, shopItems } from '../lib/commerce'
import { PageHero } from '../components/site/PageHero'
import { ProductCard } from '../components/commerce/ProductCard'
import { ProductSkeleton } from '../components/ui/Skeleton'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'

type Filter = 'all' | 'dish' | 'pantry' | 'tableware' | 'cellar' | 'gifts'
type Sort = 'featured' | 'price-low' | 'price-high' | 'name'

const categories: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'dish', label: 'From the kitchen' },
  { id: 'pantry', label: 'Pantry' },
  { id: 'tableware', label: 'Tableware' },
  { id: 'cellar', label: 'Cellar' },
  { id: 'gifts', label: 'Gifts' },
]

const steps = [
  { icon: UtensilsCrossed, title: 'Made by the kitchen', text: 'Bread is baked the morning of collection. Dishes are prepared to finish at home.' },
  { icon: ShoppingBag, title: 'Choose your time', text: 'Collect from any of our three rooms, or have it delivered within the city.' },
  { icon: Truck, title: 'Brought to your table', text: 'Packed in linen and recycled board, with simple instructions and a note.' },
]

export default function OrderPage() {
  usePageMeta(
    'Order online',
    'Order sourdough, house provisions and dishes from Vespera’s kitchen for collection or delivery in Copenhagen, Aarhus and Stockholm.',
    { image: '/images/oil-1100.webp' },
  )
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('featured')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 420)
    return () => window.clearTimeout(timer)
  }, [filter, sort])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    let items = shopItems.filter((item) => {
      if (filter === 'dish') return item.kind === 'dish'
      if (filter !== 'all') {
        const product = getProduct(item.slug)
        return item.kind === 'provision' && product?.category === filter
      }
      return true
    })
    if (term) {
      items = items.filter((item) => [item.name, item.description, item.categoryLabel].join(' ').toLowerCase().includes(term))
    }
    return [...items].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      return Number(b.kind === 'provision') - Number(a.kind === 'provision')
    })
  }, [filter, query, sort])

  return (
    <>
      <PageHero
        eyebrow="The pantry · Online ordering"
        title={
          <>
            The table,
            <br />
            <em className="text-gold">brought home.</em>
          </>
        }
        intro="Sourdough baked at dawn, butter churned by hand, dishes from the winter kitchen. Collect from one of our rooms or have it delivered to your door."
        image="oil"
        imageAlt="Cold-pressed rapeseed oil, one of the Vespera pantry provisions"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Collection', value: 'Copenhagen · Aarhus · Stockholm' },
          { label: 'Delivery', value: '45 kr. · free over 750' },
          { label: 'Next dispatch', value: 'Tomorrow, 12:00' },
        ]}
      />

      <section className="bg-ivory pb-20 pt-10 md:pb-28">
        <div className="container-editorial">
          <div className="grid border-y border-ink/12 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className={cn('flex gap-4 border-b border-ink/10 py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0', index === 0 && 'md:pl-0')}>
                  <step.icon size={17} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                  <div>
                    <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em]">{step.title}</h2>
                    <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <div className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-6 lg:flex-row lg:items-end">
              <div>
                <Eyebrow>The larder</Eyebrow>
                <h2 className="display mt-3 text-[clamp(2.4rem,4.2vw,4rem)]">Choose something for the table.</h2>
              </div>
              <div className="w-full max-w-sm">
                <div className="relative">
                  <Search size={15} strokeWidth={1.3} className="absolute left-0 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search the pantry"
                    aria-label="Search the pantry"
                    className="w-full border-0 border-b border-ink/20 bg-transparent py-2.5 pl-6 text-[13px] outline-none placeholder:text-ink-muted focus:border-gold"
                  />
                </div>
              </div>
            </div>

            <div className="sticky top-[76px] z-30 -mx-6 flex flex-wrap items-center gap-2 border-b border-ink/10 bg-ivory/95 px-6 py-3 md:top-[88px] md:mx-0 md:px-0">
              {categories.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setFilter(entry.id)}
                  aria-pressed={filter === entry.id}
                  className={cn(
                    'border px-3 py-[7px] text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors md:px-4 md:py-2',
                    filter === entry.id
                      ? 'border-ink bg-ink text-ivory'
                      : 'border-ink/15 text-ink-muted hover:border-ink/35 hover:text-ink',
                  )}
                >
                  {entry.label}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-3">
                <span className="hidden text-[9px] uppercase tracking-[0.16em] text-ink-muted sm:block">{filtered.length} items</span>
                <label htmlFor="shop-sort" className="sr-only">Sort items</label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="border-0 bg-transparent text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                  <option value="name">A – Z</option>
                </select>
              </div>
            </div>

            <div className="mt-10">
              {loading ? (
                <ProductSkeleton count={6} />
              ) : filtered.length === 0 ? (
                <div className="py-24 text-center">
                  <StarMark className="mx-auto h-4 w-4 text-gold" />
                  <p className="mt-4 font-display text-3xl">The shelf is empty.</p>
                  <p className="mt-2 text-[12px] text-ink-muted">Try another search, or see everything we make.</p>
                  <button type="button" onClick={() => { setFilter('all'); setQuery('') }} className="mt-6 border border-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] hover:bg-ink hover:text-ivory">
                    Show everything
                  </button>
                </div>
              ) : (
                <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((item, index) => (
                    <Reveal key={item.slug} delay={Math.min(index * 0.03, 0.2)} y={16}>
                      <ProductCard item={item} index={index} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-ink/12 pt-6 sm:flex-row sm:items-center">
              <p className="max-w-md text-[10px] leading-relaxed text-ink-muted">
                All orders are packed by the kitchen. Fresh bread is baked on the day of collection. Delivery is
                available Tuesday to Saturday within 10 km of each restaurant.
              </p>
              <div className="flex flex-wrap items-center gap-5 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                <Link to="/delivery-returns" className="link-line hover:text-ink">Delivery &amp; returns</Link>
                <Link to="/cart" className="link-line hover:text-ink">Your bag</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
