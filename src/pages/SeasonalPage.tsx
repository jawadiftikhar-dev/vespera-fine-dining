import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Wine } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatDate, formatPrice } from '../lib/format'
import { seasonal, tastingMenus } from '../data/menu'
import { getDish } from '../lib/commerce'
import { Img } from '../components/ui/Img'
import { Parallax } from '../components/ui/Parallax'
import { Reveal } from '../components/ui/Reveal'
import { Watermark } from '../components/ui/Watermark'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'

type MenuSlug = 'ember' | 'solstice' | 'terroir'
type Pairing = 'wine' | 'juice' | 'none'

interface Course {
  no: string
  title: string
  dish?: string
  desc?: string
}

const terroirCourses: Course[] = [
  { no: 'I', title: 'Gougères, aged Comté & truffle honey', dish: 'gougeres-comte-truffle-honey' },
  { no: 'II', title: 'Sourdough, cultured butter & seaweed salt', dish: 'sourdough-cultured-butter-seaweed-salt' },
  { no: 'III', title: 'Charred leek, hazelnut & aged cheese', dish: 'charred-leek-hazelnut-aged-cheese' },
  { no: 'IV', title: 'Celeriac, coffee & truffle', dish: 'celeriac-coffee-truffle' },
  { no: 'V', title: 'Winter squash, sage & brown butter', desc: 'Roasted whole, finished with crisped sage and a brown butter sauce.' },
  { no: 'VI', title: 'Aged Danish cheese, plum & rye', desc: 'From a small dairy in Vestsjælland, with the last of the autumn plums.' },
  { no: 'VII', title: 'Sea buckthorn tart, brown butter & marigold', dish: 'sea-buckthorn-tart-brown-butter-marigold' },
  { no: 'VIII', title: 'Buttermilk, pine & honey', dish: 'buttermilk-pine-honey' },
  { no: 'IX', title: 'Petits fours & the last glass', desc: 'A small sweetness to finish, and something to drink with it.' },
]

const winterPantry = [
  { name: 'Oyster', origin: 'Limfjord', image: 'oyster-hand' },
  { name: 'Sea buckthorn', origin: 'West coast', image: 'harvest' },
  { name: 'Celeriac', origin: 'Roskilde', image: 'artichoke' },
  { name: 'Sourdough', origin: 'The kitchen', image: 'bread' },
]

export default function SeasonalPage() {
  usePageMeta(
    'The winter menu',
    'Hibernal, the winter 2026/27 tasting menu at Vespera: oysters, fire-cooked roots, aged duck and sea buckthorn. Choose Ember, Solstice or Terroir.',
    { image: '/images/dish-scallop-1100.webp' },
  )
  const [selected, setSelected] = useState<MenuSlug>('solstice')
  const [pairing, setPairing] = useState<Pairing>('wine')

  const menu = tastingMenus.find((entry) => entry.slug === selected) ?? tastingMenus[1]
  const pairingPrice = pairing === 'wine' ? menu.pairing : pairing === 'juice' ? 450 : 0
  const total = menu.price + pairingPrice

  const today = new Date()
  const end = new Date('2027-02-28T23:59:59')
  const daysLeft = Math.max(0, Math.ceil((end.getTime() - today.getTime()) / 86400000))

  const courses: Course[] = useMemo(() => {
    if (selected === 'ember') {
      return seasonal.courses.slice(0, 7).map((course) => ({ no: course.no, title: course.title, dish: course.dish }))
    }
    if (selected === 'terroir') return terroirCourses
    return seasonal.courses.map((course) => ({ no: course.no, title: course.title, dish: course.dish }))
  }, [selected])

  return (
    <>
      <header className="relative overflow-hidden bg-ink pb-16 pt-28 text-ivory md:pb-24 md:pt-36">
        <Watermark
          text="WINTER"
          fill="#F5F1E8"
          className="absolute inset-x-0 top-24 h-[23vw] max-h-[360px] opacity-[0.04]"
        />
        <div className="container-editorial relative">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/12 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ivory/60">
              <Link to="/menu" className="transition-colors hover:text-ivory">
                The menu
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ivory/70">The winter table</span>
            </div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-gold">Ends in {daysLeft} days</p>
          </div>

          <div className="grid items-end gap-12 pt-12 lg:grid-cols-12 lg:pt-16">
            <div className="lg:col-span-8">
              <Eyebrow dark>The seasonal table · {seasonal.season}</Eyebrow>
              <h1 className="display mt-6 text-[clamp(4.3rem,12vw,12rem)] leading-[0.78]">
                Hibernal
              </h1>
              <p className="mt-8 max-w-xl font-display text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-[1.4] text-ivory/75">
                Winter, held over embers.
              </p>
              <p className="mt-5 max-w-lg text-[13px] leading-[1.95] text-ivory/65">{seasonal.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ivory/12 pt-6 text-[9px] uppercase tracking-[0.18em] text-ivory/60">
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-gold" aria-hidden="true" /> 1 December – 28 February
                </span>
                <span>11 courses · {formatPrice(tastingMenus[1].price)}</span>
                <span>Wine pairing available</span>
              </div>
            </div>
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-[340px] lg:ml-auto lg:mr-0"
              >
                <div className="arch overflow-hidden border border-ivory/15">
                  <Parallax className="aspect-[3/4] w-full" strength={16}>
                    <Img name="dish-scallop" alt="Scallop, lovage and brown butter from the winter menu" className="h-full w-full" sizes="340px" priority />
                  </Parallax>
                </div>
                <div className="absolute -bottom-4 left-1/2 flex w-[86%] -translate-x-1/2 items-center justify-between border border-ivory/15 bg-ink/95 px-4 py-3">
                  <p className="text-[8px] uppercase tracking-[0.18em] text-ivory/60">Course IV</p>
                  <p className="font-display text-lg text-ivory/85">Scallop &amp; lovage</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6">
                <div>
                  <Eyebrow>Choose the evening</Eyebrow>
                  <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Tasting menu">
                    {tastingMenus.map((entry) => (
                      <button
                        key={entry.slug}
                        type="button"
                        role="tab"
                        aria-selected={selected === entry.slug}
                        onClick={() => setSelected(entry.slug as MenuSlug)}
                        className={cn(
                          'border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors',
                          selected === entry.slug ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink-muted hover:border-ink/40 hover:text-ink',
                        )}
                      >
                        {entry.name} · {entry.courses}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Hibernal · Winter 2026/27</p>
              </div>

              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-4">
                  <h2 className="display text-[clamp(2rem,3.4vw,3rem)]">The {menu.name} menu</h2>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-gold">{menu.courses} courses</span>
                </div>
                <ul>
                  {courses.map((course, index) => {
                    const linkedDish = course.dish ? getDish(course.dish) : undefined
                    const description = course.desc ?? linkedDish?.description
                    return (
                      <Reveal key={`${selected}-${course.no}`} delay={index * 0.015} y={10}>
                        <li className="group grid grid-cols-[2.2rem_1fr_auto] items-start gap-4 border-b border-ink/10 py-5">
                          <span className="pt-1 font-display text-sm italic text-gold">{course.no}</span>
                          <div>
                            {linkedDish ? (
                              <Link to={`/menu/${linkedDish.slug}`} className="font-display text-[1.3rem] leading-tight transition-colors group-hover:text-olive">
                                {course.title}
                              </Link>
                            ) : (
                              <p className="font-display text-[1.3rem] leading-tight">{course.title}</p>
                            )}
                            {description && <p className="mt-1.5 max-w-[560px] text-[11.5px] leading-relaxed text-ink-muted">{description}</p>}
                          </div>
                          {linkedDish ? (
                            <Link to={`/menu/${linkedDish.slug}`} className="self-center text-[8px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-gold">
                              Dish
                            </Link>
                          ) : (
                            <StarMark className="mt-1.5 h-2.5 w-2.5 text-gold" />
                          )}
                        </li>
                      </Reveal>
                    )
                  })}
                </ul>
                <p className="mt-6 text-[10px] italic leading-relaxed text-ink-muted">{menu.note} Menu substitutions may occur with the market.</p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28">
                <div className="border border-ink/12 bg-cream p-6">
                  <div className="flex items-center justify-between">
                    <Eyebrow>Your evening</Eyebrow>
                    <StarMark className="h-3 w-3 text-gold" />
                  </div>
                  <h2 className="mt-4 font-display text-3xl">{menu.name}</h2>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-muted">{menu.courses} courses · per guest</p>
                  <div className="mt-5 flex items-baseline justify-between border-t border-ink/12 pt-4">
                    <span className="text-[11px] text-ink-muted">Menu</span>
                    <span className="text-[12px]">{formatPrice(menu.price)}</span>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="mb-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">Pairing</legend>
                    <div className="space-y-2">
                      {[
                        { id: 'wine' as Pairing, label: 'Wine pairing', price: menu.pairing, note: 'Six glasses, chosen by our sommelier' },
                        { id: 'juice' as Pairing, label: 'Juice pairing', price: 450, note: 'Pressed, fermented and infused in-house' },
                        { id: 'none' as Pairing, label: 'No pairing', price: 0, note: 'Water and bread are included' },
                      ].map((option) => (
                        <label
                          key={option.id}
                          className={cn(
                            'flex cursor-pointer items-center justify-between gap-3 border p-3 transition-colors',
                            pairing === option.id ? 'border-gold bg-gold/10' : 'border-ink/10 hover:border-ink/30',
                          )}
                        >
                          <span className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="pairing"
                              value={option.id}
                              checked={pairing === option.id}
                              onChange={() => setPairing(option.id)}
                              className="sr-only"
                            />
                            <span className={cn('mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border', pairing === option.id ? 'border-gold bg-gold' : 'border-ink/25')}>
                              {pairing === option.id && <Check size={8} className="text-ink" />}
                            </span>
                            <span>
                              <span className="block text-[11px] font-medium">{option.label}</span>
                              <span className="mt-0.5 block text-[9px] leading-relaxed text-ink-muted">{option.note}</span>
                            </span>
                          </span>
                          <span className="shrink-0 text-[10px] tabular-nums text-ink-muted">{option.price ? `+ ${formatPrice(option.price)}` : '—'}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-5 flex items-baseline justify-between border-t border-ink/12 pt-4">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">Total per guest</span>
                    <span className="font-display text-2xl">{formatPrice(total)}</span>
                  </div>
                  <Button to="/reservations" variant="solid" full className="mt-5">
                    Reserve this menu
                  </Button>
                  <p className="mt-3 text-center text-[9px] leading-relaxed text-ink-muted">
                    Tables open 60 days ahead. A card is not required for standard tables.
                  </p>
                </div>

                <div className="mt-6 border border-ink/10 p-5">
                  <div className="flex items-start gap-3">
                    <Wine size={16} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                    <div>
                      <p className="font-display text-lg leading-snug">Ingrid’s note</p>
                      <p className="mt-1 text-[10.5px] italic leading-relaxed text-ink-muted">
                        “Winter is the easiest season to pair. The food is darker, slower and more generous. I tend to
                        pour something with acidity — Riesling, Chablis, old Champagne.”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>What winter tastes like</Eyebrow>
              <h2 className="display mt-5 text-[clamp(2.4rem,4.2vw,4rem)]">
                Four things
                <br />
                from the cold store.
              </h2>
              <p className="mt-5 max-w-sm text-[12.5px] leading-[1.9] text-ink-muted">
                Oysters in their coldest month. Roots sweetened by frost. Sea buckthorn, frozen at the moment of
                picking. Bread, from a starter older than most of the kitchen.
              </p>
              <div className="mt-8 border-t border-ink/15 pt-5">
                <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Served until</p>
                <p className="mt-2 font-display text-2xl">{formatDate('2027-02-28')}</p>
                <p className="mt-1 text-[10px] text-ink-muted">Then the menu changes, and the sea buckthorn is gone.</p>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-2 gap-4">
                {winterPantry.map((item, index) => (
                  <Reveal key={item.name} delay={index * 0.05} className={index % 2 === 1 ? 'pt-8' : ''}>
                    <div className="group">
                      <div className="overflow-hidden">
                        <Img name={item.image} alt={item.name} className={index % 3 === 0 ? 'aspect-[4/5]' : 'aspect-square'} sizes="(max-width: 1024px) 50vw, 24vw" imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-105" />
                      </div>
                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <p className="font-display text-lg">{item.name}</p>
                        <p className="text-[8px] uppercase tracking-[0.14em] text-gold">{item.origin}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-20">
        <div className="container-editorial flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Eyebrow>The last of the season</Eyebrow>
            <p className="mt-4 max-w-xl font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">
              Hibernal is served until 28 February. Then we open the windows.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button to="/reservations" variant="solid">
              Reserve a table
            </Button>
            <Button to="/menu" variant="outline">
              See all dishes
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
