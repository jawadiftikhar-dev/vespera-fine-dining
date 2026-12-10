import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Search, Star, X } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatPrice, titleCase } from '../lib/format'
import { dishes, menuCategories, tastingMenus } from '../data/menu'
import type { CategoryId, Dietary } from '../types'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { ListSkeleton } from '../components/ui/Skeleton'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

type Sort = 'course' | 'price-low' | 'price-high' | 'name'

const dietaryFilters: { id: Dietary; label: string }[] = [
  { id: 'vegetarian', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten free' },
  { id: 'dairy-free', label: 'Dairy free' },
  { id: 'signature', label: 'Signature' },
]

export default function MenuPage() {
  usePageMeta(
    'The menu',
    'Explore Vespera’s seasonal menu: oysters, fire-cooked meat, garden plates and desserts, with ingredients, allergens and wine pairings.',
    { image: '/images/dish-oyster-1100.webp' },
  )
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [dietary, setDietary] = useState<Dietary[]>([])
  const [sort, setSort] = useState<Sort>('course')
  const [loading, setLoading] = useState(false)
  const [hovered, setHovered] = useState<(typeof dishes)[number] | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const previewX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 })
  const previewY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 })

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    let result = dishes.filter((dish) => {
      if (category !== 'all' && dish.category !== category) return false
      if (dietary.length && !dietary.every((tag) => dish.dietary.includes(tag))) return false
      if (!term) return true
      return [dish.name, dish.description, dish.ingredients.join(' '), dish.category].join(' ').toLowerCase().includes(term)
    })
    result = [...result].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'name') return a.name.localeCompare(b.name)
      const order = menuCategories.findIndex((entry) => entry.id === a.category) - menuCategories.findIndex((entry) => entry.id === b.category)
      return order
    })
    return result
  }, [query, category, dietary, sort])

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 280)
    return () => window.clearTimeout(timer)
  }, [category, dietary, sort])

  const toggleDietary = (tag: Dietary) => {
    setDietary((current) => (current.includes(tag) ? current.filter((entry) => entry !== tag) : [...current, tag]))
  }

  const reset = () => {
    setQuery('')
    setCategory('all')
    setDietary([])
    setSort('course')
  }

  const activeFilters = Boolean(query || category !== 'all' || dietary.length || sort !== 'course')

  const trackMouse = (event: React.MouseEvent) => {
    const offset = event.clientX > window.innerWidth - 340 ? -300 : 28
    mouseX.set(event.clientX + offset)
    mouseY.set(event.clientY - 150)
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Menu',
            name: 'Vespera — Hibernal, Winter 2026/27',
            inLanguage: 'en',
            hasMenuSection: menuCategories.map((category) => ({
              '@type': 'MenuSection',
              name: category.label,
              hasMenuItem: dishes
                .filter((dish) => dish.category === category.id)
                .map((dish) => ({
                  '@type': 'MenuItem',
                  name: dish.name,
                  description: dish.description,
                  offers: { '@type': 'Offer', price: dish.price, priceCurrency: 'DKK' },
                })),
            })),
          }),
        }}
      />
      <PageHero
        eyebrow="The menu · Hibernal"
        title={
          <>
            What the
            <br />
            <em className="text-gold">season gives.</em>
          </>
        }
        intro="Our menu is written each morning, after the deliveries arrive. These are the plates of the winter table — some stay for months, others for a week."
        image="dish-oyster"
        imageAlt="Oyster with caviar, from the winter menu"
        imageAspect="aspect-[4/5] md:aspect-[4/5]"
        meta={[
          { label: 'Season', value: 'Winter 2026 / 27' },
          { label: 'Courses', value: '7 or 11' },
          { label: 'Dietary', value: 'Vegetarian & vegan available' },
        ]}
      />

      <section className="bg-ink py-14 text-ivory md:py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 border-b border-ivory/15 pb-7 sm:flex-row sm:items-end">
            <div>
              <Eyebrow dark>The tasting menus</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2.3rem,4vw,3.8rem)]">Choose your evening.</h2>
            </div>
            <Link to="/seasonal" className="link-quiet border-ivory/25 text-ivory/65 hover:border-gold hover:text-ivory">
              The winter table
            </Link>
          </div>
          <div className="grid md:grid-cols-3">
            {tastingMenus.map((menu, index) => (
              <Reveal key={menu.slug} delay={index * 0.07}>
                <div className="flex h-full flex-col border-b border-ivory/12 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-3xl">{menu.name}</h3>
                    <span className="text-[9px] uppercase tracking-[0.18em] text-ivory/60">{menu.courses} courses</span>
                  </div>
                  <p className="mt-3 text-[12px] leading-[1.8] text-ivory/65">{menu.description}</p>
                  <div className="mt-auto pt-6">
                    <p className="font-display text-2xl">{formatPrice(menu.price)}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-ivory/60">
                      Wine pairing {formatPrice(menu.pairing)}
                    </p>
                    <Link
                      to="/seasonal"
                      className="mt-5 inline-flex items-center gap-2 border-b border-ivory/25 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:border-gold hover:text-ivory"
                    >
                      View the menu <StarMark className="h-2 w-2 text-gold" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/12 pb-7">
            <div>
              <SectionNumber number="01" label="À la carte, in the room" />
              <h2 className="display mt-4 text-[clamp(2.4rem,4.2vw,4rem)]">The winter plates.</h2>
            </div>
            <p className="max-w-[300px] text-[10px] leading-relaxed text-ink-muted">
              Individual dishes are served at lunch and at the bar. In the main room, we serve the tasting menu only.
            </p>
          </div>

          <div className="sticky top-[76px] z-30 -mx-6 border-b border-ink/10 bg-ivory/95 px-6 py-4 md:top-[88px] md:mx-0 md:px-0">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full max-w-md">
                <Search size={15} strokeWidth={1.3} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search dishes, ingredients, courses"
                  aria-label="Search the menu"
                  className="w-full border-0 border-b border-ink/20 bg-transparent py-2.5 pl-6 text-[13px] text-ink outline-none placeholder:text-ink-muted focus:border-gold"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  aria-pressed={category === 'all'}
                  className={cn(
                    'border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors',
                    category === 'all' ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink-muted hover:border-ink/40 hover:text-ink',
                  )}
                >
                  All
                </button>
                {menuCategories.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setCategory(entry.id)}
                    aria-pressed={category === entry.id}
                    className={cn(
                      'border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors',
                      category === entry.id ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink-muted hover:border-ink/40 hover:text-ink',
                    )}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[8px] uppercase tracking-[0.18em] text-ink-muted">Dietary</span>
                {dietaryFilters.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => toggleDietary(entry.id)}
                    aria-pressed={dietary.includes(entry.id)}
                    className={cn(
                      'border px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.14em] transition-colors',
                      dietary.includes(entry.id)
                        ? 'border-gold bg-gold/15 text-olive'
                        : 'border-ink/12 text-ink-muted hover:border-ink/30 hover:text-ink',
                    )}
                  >
                    {entry.label}
                  </button>
                ))}
                {activeFilters && (
                  <button type="button" onClick={reset} className="ml-2 text-[9px] uppercase tracking-[0.16em] text-gold underline-offset-4 hover:underline">
                    Reset
                  </button>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">{filtered.length} plates</span>
                <label htmlFor="menu-sort" className="sr-only">
                  Sort the menu
                </label>
                <select
                  id="menu-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="border-0 bg-transparent py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted outline-none focus:text-ink"
                >
                  <option value="course">By course</option>
                  <option value="price-low">Price, low to high</option>
                  <option value="price-high">Price, high to low</option>
                  <option value="name">A – Z</option>
                </select>
              </div>
            </div>
          </div>

          <div onMouseMove={trackMouse} onMouseLeave={() => setHovered(null)}>
            {loading ? (
              <ListSkeleton count={5} />
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center py-24 text-center">
                <StarMark className="h-5 w-5 text-gold" />
                <p className="mt-5 font-display text-3xl">Nothing matches that combination.</p>
                <p className="mt-2 text-[12px] text-ink-muted">Try a broader search, or clear the filters.</p>
                <button type="button" onClick={reset} className="mt-6 border border-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] hover:bg-ink hover:text-ivory">
                  Show all dishes
                </button>
              </div>
            ) : (
              <div>
                {filtered.map((dish, index) => (
                  <Reveal key={dish.slug} y={12}>
                    <Link
                      to={`/menu/${dish.slug}`}
                      onMouseEnter={() => setHovered(dish)}
                      onFocus={() => setHovered(dish)}
                      data-cursor-label="Dish"
                      className="group grid grid-cols-[2.4rem_1fr_auto] items-center gap-4 border-b border-ink/10 py-5 transition-colors hover:bg-cream/60 md:grid-cols-[3rem_1fr_110px_auto] md:gap-6 md:py-6"
                    >
                      <span className="self-start pt-1 font-display text-sm italic text-gold md:self-center md:pt-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="font-display text-[1.35rem] leading-tight transition-colors group-hover:text-olive md:text-[1.55rem]">
                            {dish.name}
                          </h3>
                          {dish.signature && <Star size={11} className="fill-gold text-gold" aria-label="Signature dish" />}
                        </div>
                        <p className="mt-1.5 max-w-[600px] text-[11.5px] leading-relaxed text-ink-muted">{dish.description}</p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2">
                          <span className="text-[8px] uppercase tracking-[0.15em] text-ink-muted">
                            {menuCategories.find((entry) => entry.id === dish.category)?.label}
                          </span>
                          {dish.dietary.map((tag) => (
                            <span key={tag} className="border border-olive/20 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.12em] text-olive">
                              {titleCase(tag)}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="hidden w-[110px] md:block">
                        <Img name={dish.image} alt={dish.name} className="aspect-[4/3] w-full" sizes="110px" />
                      </div>
                      <div className="flex items-center gap-4 justify-self-end">
                        <span className="text-[12px] font-medium tabular-nums text-ink/70">{formatPrice(dish.price)}</span>
                        <span className="hidden h-8 w-8 items-center justify-center border border-ink/10 text-ink-muted transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:flex">
                          <StarMark className="h-2.5 w-2.5" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          <p className="mt-8 text-[10px] italic leading-relaxed text-ink-muted">
            Allergens and full ingredients are listed on each dish page. Prices include VAT. A 5% service charge is
            added for tables of six or more.
          </p>
        </div>
      </section>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[250px] lg:block"
        style={{ x: previewX, y: previewY }}
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.96 }}
        transition={{ duration: 0.25 }}
        aria-hidden="true"
      >
        {hovered && (
          <div className="bg-ivory p-2 shadow-2xl">
            <Img name={hovered.image} alt="" className="aspect-[4/5] w-full" sizes="250px" />
            <div className="flex items-center justify-between px-1 pb-1 pt-2">
              <span className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">
                {menuCategories.find((entry) => entry.id === hovered.category)?.label}
              </span>
              <span className="text-[8px] uppercase tracking-[0.14em] text-gold">View dish</span>
            </div>
          </div>
        )}
      </motion.div>

      <section className="bg-[#DDE1D4] py-16 md:py-20">
        <div className="container-editorial flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Eyebrow>Prefer to be guided?</Eyebrow>
            <p className="mt-4 max-w-xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-tight">
              The full evening is eleven courses. We will take care of the rest.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button to="/reservations" variant="solid">
              Reserve a table
            </Button>
            <Button to="/seasonal" variant="outline">
              The winter table
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
