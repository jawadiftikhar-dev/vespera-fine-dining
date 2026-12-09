import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Copy, Star } from 'lucide-react'
import { SITE_URL, usePageMeta } from '../lib/meta'
import { cn, formatPrice, titleCase } from '../lib/format'
import { dishes, menuCategories } from '../data/menu'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'
import { WishlistButton } from '../components/ui/WishlistButton'
import NotFoundPage from './NotFoundPage'

export default function DishPage() {
  const { slug } = useParams()
  const dish = dishes.find((entry) => entry.slug === slug)
  const index = dishes.findIndex((entry) => entry.slug === slug)
  const { notify } = useStore()

  usePageMeta(
    dish ? dish.name : 'Dish not found',
    dish ? `${dish.description} A dish from the Vespera winter menu.` : 'This dish is no longer on the menu.',
    {
      image: dish ? `/images/${dish.image}-1100.webp` : undefined,
      type: 'product',
      noindex: !dish,
    },
  )

  if (!dish) return <NotFoundPage />

  const previous = dishes[(index - 1 + dishes.length) % dishes.length]
  const next = dishes[(index + 1) % dishes.length]
  const related = dishes.filter((entry) => entry.category === dish.category && entry.slug !== dish.slug).slice(0, 3)
  const fallbackRelated = related.length < 3 ? dishes.filter((entry) => entry.slug !== dish.slug && !related.includes(entry)).slice(0, 3 - related.length) : []
  const suggestions = [...related, ...fallbackRelated]

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      notify('Dish link copied to your clipboard.')
    } catch {
      notify('Copy the address from your browser to share this dish.', 'info')
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MenuItem',
            name: dish.name,
            description: dish.description,
            offers: { '@type': 'Offer', price: dish.price, priceCurrency: 'DKK' },
            suitableForDiet: dish.dietary.includes('vegetarian') ? 'https://schema.org/VegetarianDiet' : undefined,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'The menu', item: `${SITE_URL}/menu` },
              { '@type': 'ListItem', position: 3, name: dish.name, item: `${SITE_URL}/menu/${dish.slug}` },
            ],
          }),
        }}
      />

      <div className="bg-ivory pt-24 md:pt-32">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              <Link to="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/menu" className="transition-colors hover:text-ink">
                The menu
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink/70">{dish.name}</span>
            </div>
            <button type="button" onClick={copyLink} className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
              <Copy size={12} strokeWidth={1.3} /> Copy link
            </button>
          </div>

          <div className="grid gap-10 py-10 md:py-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
                  <Img
                    name={dish.image}
                    alt={dish.imageAlt}
                    className="aspect-[4/5] w-full"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    priority
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2 bg-ivory/92 px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-ink">
                    <Star size={10} className="fill-gold text-gold" aria-hidden="true" />
                    {dish.signature ? 'Signature' : 'The winter table'}
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <WishlistButton slug={dish.slug} name={dish.name} className="h-11 w-11" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">{dish.season} · {dish.available ? 'On the menu' : 'Not currently served'}</p>
                  <button type="button" onClick={copyLink} aria-label="Share this dish" className="text-ink-muted transition-colors hover:text-gold">
                    <StarMark className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <Eyebrow>
                {menuCategories.find((entry) => entry.id === dish.category)?.label} · Course {String(index + 1).padStart(2, '0')}
              </Eyebrow>
              <h1 className="display mt-5 text-[clamp(2.8rem,5.6vw,5.2rem)] leading-[0.95]">{dish.name}</h1>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="font-display text-2xl text-olive">{formatPrice(dish.price)}</span>
                <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
                <div className="flex flex-wrap gap-2">
                  {dish.dietary.map((tag) => (
                    <span key={tag} className="border border-olive/25 px-2 py-1 text-[8px] uppercase tracking-[0.14em] text-olive">
                      {titleCase(tag)}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-8 font-display text-[clamp(1.35rem,2vw,1.8rem)] italic leading-[1.5] text-ink/75">
                {dish.description}
              </p>
              <p className="mt-6 text-[13px] leading-[1.95] text-ink-muted">{dish.longDescription}</p>

              <div className="mt-10 border-t border-ink/12 pt-7">
                <div className="flex items-baseline justify-between">
                  <h2 className="eyebrow text-olive">Ingredients</h2>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">{dish.ingredients.length} components</span>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {dish.ingredients.map((ingredient) => (
                    <li key={ingredient} className="flex items-center gap-2 border-b border-ink/8 py-2 text-[12px] text-ink-muted">
                      <span className="h-1 w-1 bg-gold" aria-hidden="true" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="eyebrow text-olive">Allergens</h2>
                  <p className="mt-3 text-[12px] leading-relaxed text-ink-muted">
                    {dish.allergens.length ? dish.allergens.join(' · ') : 'None declared'}
                  </p>
                  <p className="mt-2 text-[10px] italic text-ink-muted">
                    Please tell us about allergies when booking. Our kitchen handles all major allergens.
                  </p>
                </div>
                <div className="bg-cream p-5">
                  <h2 className="eyebrow text-olive">Ingrid suggests</h2>
                  <p className="mt-2 font-display text-[1.2rem] leading-tight">{dish.pairing.name}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-ink-muted">{dish.pairing.producer}</p>
                  <p className="mt-2 text-[11px] italic leading-relaxed text-ink-muted">{dish.pairing.notes}</p>
                  <p className="mt-3 text-[11px] font-semibold text-olive">{formatPrice(dish.pairing.price)} <span className="font-normal text-ink-muted">by the glass</span></p>
                </div>
              </div>

              <div className="mt-8 border-l border-gold/50 pl-5">
                <p className="eyebrow text-gold">From the chef</p>
                <p className="mt-2 font-display text-[1.25rem] italic leading-snug text-ink/70">“{dish.chefNote}”</p>
                <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-ink-muted">Elias Vestergaard</p>
              </div>

              <div className="mt-8 border-t border-ink/12 pt-7">
                <p className="eyebrow text-olive">The story of the plate</p>
                <p className="mt-3 text-[12px] leading-[1.9] text-ink-muted">{dish.story}</p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button to={`/order/${dish.slug}`} variant="solid">
                  Order this dish
                </Button>
                <Button to="/reservations" variant="outline">
                  Reserve a table
                </Button>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center gap-2 border border-transparent px-3 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-ink"
                >
                  <Copy size={13} strokeWidth={1.2} /> Share
                </button>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-ink/12 pt-5">
                <Link to={`/menu/${previous.slug}`} className="group flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
                  <ArrowLeft size={13} strokeWidth={1.3} className="transition-transform duration-500 group-hover:-translate-x-1" />
                  <span className="hidden sm:block">{previous.name}</span>
                  <span className="sm:hidden">Previous</span>
                </Link>
                <Link to={`/menu/${next.slug}`} className="group flex items-center gap-3 text-right text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
                  <span className="hidden sm:block">{next.name}</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight size={13} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-[#DDE1D4] py-16 md:py-20">
        <div className="container-editorial">
          <div className="flex items-end justify-between gap-5 border-b border-ink/15 pb-6">
            <div>
              <SectionNumber number="Next" label="From the same part of the menu" />
              <h2 className="display mt-4 text-[clamp(2rem,3.5vw,3.2rem)]">You may also like.</h2>
            </div>
            <Link to="/menu" className="link-quiet hidden sm:inline-flex">
              All dishes
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {suggestions.map((entry) => (
              <Link key={entry.slug} to={`/menu/${entry.slug}`} className="group block">
                <div className="overflow-hidden">
                  <Img name={entry.image} alt={entry.name} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 100vw, 30vw" imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg leading-tight transition-colors group-hover:text-olive">{entry.name}</h3>
                  <span className={cn('shrink-0 text-[11px]', entry.signature ? 'text-gold' : 'text-ink-muted')}>{formatPrice(entry.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
