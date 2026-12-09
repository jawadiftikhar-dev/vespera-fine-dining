import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn } from '../lib/format'
import { useBodyScrollLock, useDialogFocus } from '../lib/hooks'
import { imageAssetUrl, images } from '../lib/imageManifest'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Skeleton } from '../components/ui/Skeleton'
import { Reveal } from '../components/ui/Reveal'

type GalleryCategory = 'Food' | 'Room' | 'At work' | 'Details'

interface GalleryItem {
  image: string
  category: GalleryCategory
  caption: string
  aspect: string
}

const gallery: GalleryItem[] = [
  { image: 'dish-oyster', category: 'Food', caption: 'Oyster, sea buckthorn and Oscietra', aspect: 'aspect-[4/5]' },
  { image: 'dining-sunlit', category: 'Room', caption: 'The dining room, before service', aspect: 'aspect-[3/4]' },
  { image: 'chef-elias', category: 'At work', caption: 'Elias, at the pass', aspect: 'aspect-[4/5]' },
  { image: 'dish-duck', category: 'Food', caption: 'Aged duck, quince and juniper', aspect: 'aspect-[5/4]' },
  { image: 'dining-window', category: 'Room', caption: 'Table nine, set for the evening', aspect: 'aspect-[3/4]' },
  { image: 'service-canapes', category: 'At work', caption: 'Canapés, passed at dusk', aspect: 'aspect-[4/5]' },
  { image: 'bread', category: 'Details', caption: 'Sourdough, from the morning bake', aspect: 'aspect-[4/3]' },
  { image: 'dish-sea-buckthorn', category: 'Food', caption: 'Sea buckthorn tart and marigold', aspect: 'aspect-[5/4]' },
  { image: 'bar-ceiling', category: 'Room', caption: 'The lantern bar, after dark', aspect: 'aspect-[3/4]' },
  { image: 'plating-tweezers', category: 'At work', caption: 'The last detail before service', aspect: 'aspect-[4/3]' },
  { image: 'wine-glasses', category: 'Details', caption: 'Two glasses from the pairing', aspect: 'aspect-[4/3]' },
  { image: 'dish-turbot', category: 'Food', caption: 'Turbot, cauliflower and seaweed butter', aspect: 'aspect-[5/4]' },
  { image: 'dining-mirror', category: 'Room', caption: 'The mirrored salon, Stockholm', aspect: 'aspect-[4/5]' },
  { image: 'kitchen-plating', category: 'At work', caption: 'Pre-service, at the stove', aspect: 'aspect-[4/3]' },
  { image: 'oyster-hand', category: 'Details', caption: 'An oyster, opened to order', aspect: 'aspect-[3/4]' },
  { image: 'dish-charred', category: 'Food', caption: 'Charred leek and hazelnut', aspect: 'aspect-[5/4]' },
  { image: 'dining-reflection', category: 'Room', caption: 'Glassware and candlelight', aspect: 'aspect-[4/3]' },
  { image: 'ceramics', category: 'Details', caption: 'Hand-thrown stoneware, Aarhus', aspect: 'aspect-[4/3]' },
  { image: 'team-cooking', category: 'At work', caption: 'Service, in motion', aspect: 'aspect-[4/3]' },
  { image: 'dish-chocolate', category: 'Food', caption: 'Dark chocolate, rye and smoked cream', aspect: 'aspect-[4/5]' },
  { image: 'stairs', category: 'Room', caption: 'The stair to the private rooms', aspect: 'aspect-[3/4]' },
  { image: 'bar-lanterns', category: 'Room', caption: 'The bar, at dusk', aspect: 'aspect-[5/4]' },
  { image: 'hand-plate', category: 'At work', caption: 'At the pass, before service', aspect: 'aspect-[4/3]' },
  { image: 'dish-gougeres-2', category: 'Food', caption: 'Gougères, warm from the oven', aspect: 'aspect-[4/5]' },
]

const filters = ['All', 'Food', 'Room', 'At work', 'Details'] as const

export default function GalleryPage() {
  usePageMeta('Gallery', 'A visual journal of Vespera: the dining rooms, the plates, the kitchen and the details that make an evening.', {
    image: '/images/dining-sunlit-1100.webp',
  })
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((item) => item.category === filter)), [filter])

  useBodyScrollLock(active !== null)
  useDialogFocus(active !== null, dialogRef, () => setActive(null))

  useEffect(() => {
    setLoading(true)
    setActive(null)
    const timer = window.setTimeout(() => setLoading(false), 380)
    return () => window.clearTimeout(timer)
  }, [filter])

  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') setActive((current) => (current === null ? null : (current + 1) % items.length))
      if (event.key === 'ArrowLeft') setActive((current) => (current === null ? null : (current - 1 + items.length) % items.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items.length])

  const current = active !== null ? items[active] : null

  return (
    <>
      <PageHero
        eyebrow="Gallery · 2016 – 2026"
        title={
          <>
            The room, the food,
            <br />
            <em className="text-gold">the hands.</em>
          </>
        }
        intro="A decade of evenings, collected in fragments. The plates change with the season; the light stays much the same."
        layout="editorial"
        tone="ivory"
        meta={[
          { label: 'Photography', value: 'House archive' },
          { label: 'Rooms', value: 'Copenhagen · Aarhus · Stockholm' },
          { label: 'Editions', value: '2026' },
        ]}
      />

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="sticky top-[76px] z-30 -mx-6 flex flex-wrap items-center gap-2 border-y border-ink/10 bg-ivory/95 px-6 py-3 backdrop-blur-none md:top-[88px] md:mx-0 md:px-0">
            {filters.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setFilter(entry)}
                aria-pressed={filter === entry}
                className={cn(
                  'border px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300',
                  filter === entry
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-transparent text-ink-muted hover:border-ink/20 hover:text-ink',
                )}
              >
                {entry}
              </button>
            ))}
            <span className="ml-auto hidden text-[9px] uppercase tracking-[0.18em] text-ink-muted sm:block">
              {items.length} images
            </span>
          </div>

          <div className="mt-8">
            {loading ? (
              <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className={cn('mb-5 w-full break-inside-avoid', ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[5/4]', 'aspect-[3/4]'][index])}
                  />
                ))}
              </div>
            ) : items.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-display text-3xl">Nothing in this room yet.</p>
                <button type="button" onClick={() => setFilter('All')} className="link-quiet mt-6">
                  See everything
                </button>
              </div>
            ) : (
              <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {items.map((item, index) => (
                  <motion.button
                    key={item.image + item.caption}
                    type="button"
                    onClick={() => setActive(index)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: Math.min(index * 0.035, 0.4), ease: [0.22, 1, 0.36, 1] }}
                    className="group relative mb-5 block w-full break-inside-avoid text-left"
                    data-cursor-label="View"
                  >
                    <div className="overflow-hidden bg-stone">
                      <Img
                        name={item.image}
                        alt=""
                        className={cn('w-full', item.aspect)}
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.035]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" aria-hidden="true" />
                    <div className="mt-2.5 flex items-center justify-between gap-4">
                      <span className="text-[9px] uppercase tracking-[0.15em] text-ink-muted">{item.caption}</span>
                      <span className="shrink-0 text-[8px] uppercase tracking-[0.16em] text-gold">{item.category}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-md text-[10px] leading-relaxed text-ink-muted">
              All photographs from the Vespera archive. Please ask before reproducing them. The food in these images
              may no longer be on the menu.
            </p>
            <p className="text-[9px] uppercase tracking-[0.2em] text-ink-muted">Copenhagen · 55°40′N</p>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {current && active !== null && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="theme-dark fixed inset-0 z-[200] flex flex-col bg-ink/97 text-ivory"
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActive(null)
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/60">
                {active + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                data-autofocus
                aria-label="Close gallery"
                className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory/70 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <X size={16} strokeWidth={1.2} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-20">
              <button
                type="button"
                onClick={() => setActive((a) => (a === null ? null : (a - 1 + items.length) % items.length))}
                aria-label="Previous image"
                className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory/60 transition-colors hover:border-gold hover:text-gold md:left-6"
              >
                <ArrowLeft size={18} strokeWidth={1.1} />
              </button>
              <motion.div
                key={current.image}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-[72vh] max-w-full items-center justify-center"
              >
                <img
                  src={imageAssetUrl(images[current.image].variants[0].file)}
                  alt={current.caption}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </motion.div>
              <button
                type="button"
                onClick={() => setActive((a) => (a === null ? null : (a + 1) % items.length))}
                aria-label="Next image"
                className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory/60 transition-colors hover:border-gold hover:text-gold md:right-6"
              >
                <ArrowRight size={18} strokeWidth={1.1} />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-ivory/10 px-5 py-5 md:px-8">
              <p className="font-display text-lg italic text-ivory/80">{current.caption}</p>
              <p className="text-[8px] uppercase tracking-[0.18em] text-gold">{current.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
