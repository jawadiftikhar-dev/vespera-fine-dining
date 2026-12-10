import { useRef, useState, type FormEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { usePageMeta } from '../lib/meta'
import { addDays, dateKey, formatDate, formatPrice } from '../lib/format'
import { useStore } from '../context/StoreContext'
import { dishes, menuCategories, seasonal, tastingMenus } from '../data/menu'
import { journalPreviews } from '../data/journalPreviews'
import { team } from '../data/team'
import { locations } from '../data/locations'
import { Img } from '../components/ui/Img'
import { Reveal, ImageReveal, FadeIn } from '../components/ui/Reveal'
import { Parallax } from '../components/ui/Parallax'
import { Watermark } from '../components/ui/Watermark'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

export default function HomePage() {
  usePageMeta(
    'Vespera',
    'Vespera is a fire-led fine dining restaurant on Copenhagen’s harbour. Seasonal tasting menus, fourteen tables and a cellar worth lingering in.',
    { image: '/images/hero-fire-1100.webp' },
  )
  const heroRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.55])

  const navigate = useNavigate()
  const [quick, setQuick] = useState({ location: 'copenhagen', date: '', guests: '2' })
  const [quickError, setQuickError] = useState('')
  const { notify } = useStore()

  const submitQuick = (event: FormEvent) => {
    event.preventDefault()
    if (!quick.date) {
      setQuickError('Choose a date to see the evening.')
      return
    }
    setQuickError('')
    notify('Choose a time and we will hold the table.', 'info')
    navigate(`/reservations?location=${quick.location}&date=${quick.date}&guests=${quick.guests}`)
  }

  const signatureDishes = dishes.filter((dish) => dish.signature)
  const today = new Date()
  const seasonEnd = new Date('2027-02-28T23:59:59')
  const daysLeft = Math.max(0, Math.ceil((seasonEnd.getTime() - today.getTime()) / 86400000))
  const chef = team[0]
  const journal = journalPreviews
  const marquee = ['Fire-led', 'Seasonal', 'Two Michelin stars', 'Fourteen tables', 'Copenhagen', 'Since 2016']

  return (
    <>
      <section ref={heroRef} className="relative min-h-[720px] overflow-hidden bg-ink text-ivory" aria-label="Welcome to Vespera">
        <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
          <Img
            name="hero-fire"
            priority
            className="h-full w-full"
            imgClassName="object-cover object-[60%_center]"
            sizes="100vw"
          />
        </motion.div>
        <motion.div className="absolute inset-0 bg-ink/30" style={{ opacity: overlayOpacity }} aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,26,25,0.77)_0%,rgba(23,26,25,0.25)_55%,rgba(23,26,25,0.25)_100%)]" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(to_top,rgba(17,20,19,0.8),rgba(17,20,19,0.1),transparent)]" aria-hidden="true" />

        <div className="container-editorial relative flex min-h-[100svh] flex-col justify-between pb-10 pt-28 md:pb-14 md:pt-36">
          <FadeIn className="flex items-start justify-between gap-6" delay={0.2}>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
              <span className="eyebrow text-ivory/60">{seasonal.season} · The winter table</span>
            </div>
            <p className="hidden text-right text-[9px] uppercase leading-loose tracking-[0.2em] text-ivory/60 sm:block">
              Havnegade 41, Copenhagen
              <br />
              55°40′N · 12°34′E
            </p>
          </FadeIn>

          <div className="mt-auto pt-24">
            <div className="mb-6 flex items-center gap-4 md:mb-10">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <span className="eyebrow text-ivory/70">Two Michelin stars · A Green Star</span>
            </div>

            <h1 className="display text-[clamp(3.6rem,9.4vw,9.8rem)] leading-[0.8]">
              <span className="block pb-2">An evening,</span>
              <span className="block pb-3 pl-[6vw] md:pl-[12vw]">
                <em className="font-light text-gold">considered.</em>
              </span>
            </h1>

            <div className="mt-9 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7 lg:col-span-5">
                <p className="max-w-md border-l border-ivory/20 pl-5 text-[13px] leading-[1.9] text-ivory/70">
                  A fire-led restaurant on the Copenhagen harbour. Fourteen tables, a cellar of small growers, and a
                  menu written by the weather.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Button to="/reservations" variant="gold" size="lg">
                    Reserve a table
                  </Button>
                  <Link
                    to="/menu"
                    className="group inline-flex items-center gap-3 border-b border-ivory/30 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/80 transition-colors hover:border-gold hover:text-ivory"
                  >
                    Explore the menu
                    <ArrowUpRight size={14} strokeWidth={1.3} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute bottom-28 right-0 hidden w-[215px] lg:block">
              <Link to="/gallery" data-cursor-label="Enter" className="group block w-full">
                <div className="relative overflow-hidden">
                  <Img
                    name="dining-sunlit"
                    alt="The dining room at Vespera, lit for the evening"
                    className="aspect-[4/5] w-full"
                    sizes="215px"
                    imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-gold text-ink">
                    <ArrowUpRight size={14} strokeWidth={1.2} />
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-4 text-[8px] uppercase tracking-[0.16em] text-ivory/65">
                  <span>The dining room</span>
                  <span className="text-gold">No. 01</span>
                </div>
              </Link>
            </div>
          </div>

          <motion.div
            className="mt-12 flex items-center justify-between border-t border-ivory/15 pt-5 text-[9px] uppercase tracking-[0.2em] text-ivory/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <span className="hidden sm:block">Scroll to enter</span>
            <motion.span
              className="flex items-center gap-2 text-ivory/60"
              animate={reduce ? {} : { y: [0, 5, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={12} strokeWidth={1.3} />
              <span className="sm:hidden">Scroll</span>
            </motion.span>
            <span>An evening, considered</span>
          </motion.div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-ink/10 bg-ivory py-4 text-olive">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {marquee.map((word) => (
                <span key={`${copy}-${word}`} className="flex items-center gap-8 px-8 text-[9px] font-semibold uppercase tracking-[0.24em]">
                  {word}
                  <StarMark className="h-2.5 w-2.5 text-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="bg-ivory py-20 md:py-32">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-12 md:gap-8 lg:gap-10">
            <div className="md:col-span-7">
              <Reveal>
                <SectionNumber number="01" label="The idea" />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-8 max-w-[13ch] text-[clamp(2.9rem,5.8vw,5.7rem)]">
                  We cook with fire, <em className="text-gold">patience</em>, and what the season gives.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10 max-w-lg text-[13.5px] leading-[1.95] text-ink-muted">
                  <p>
                    Vespera began in a former grain warehouse on Havnegade, with a single open fire and fourteen
                    tables. We kept the stone walls, the harbour light and the quiet. Everything else is written
                    each morning.
                  </p>
                  <p className="mt-5">
                    The kitchen works with small growers, day boats and a cellar of producers we know by name. There
                    is no à la carte in the evening — only a menu that follows the season, and a room in which to
                    take your time.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-ink/12 pt-7">
                  <Link to="/philosophy" className="link-quiet py-4">
                    Our philosophy
                  </Link>
                  <div className="flex items-center gap-8">
                    {[
                      { value: '14', label: 'Tables' },
                      { value: '2⭑', label: 'Michelin' },
                      { value: '1', label: 'Green star' },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-2xl leading-none">{stat.value}</p>
                        <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-ink-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="relative md:col-span-5 md:pl-2 lg:pl-8">
              <Reveal delay={0.1}>
                <div className="relative">
                  <ImageReveal className="relative aspect-[4/5] w-full">
                    <Parallax className="absolute inset-0" strength={18}>
                      <Img name="dining-sunlit" alt="The Vespera dining room in warm afternoon light" className="h-full w-full" sizes="(max-width: 1024px) 100vw, 38vw" />
                    </Parallax>
                    <span className="absolute left-4 top-4 z-10 flex items-center gap-2 bg-ivory/92 px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-ink">
                      <StarMark className="h-2 w-2 text-gold" />
                      The dining room · Havnegade
                    </span>
                  </ImageReveal>
                </div>
              </Reveal>
              <Reveal delay={0.25} className="relative z-10 -mt-20 ml-auto hidden w-[58%] max-w-[270px] sm:block lg:-mt-28 lg:mr-[-2rem]">
                <div className="border-[6px] border-ivory bg-ivory">
                  <Img name="plating-tweezers" alt="A final garnish being placed at the pass" className="aspect-square w-full" sizes="260px" />
                  <p className="bg-ivory px-1 pb-2 pt-2 text-[8px] uppercase tracking-[0.16em] text-ink-muted">At the pass, 19:42</p>
                </div>
              </Reveal>
              <div className="vertical-label absolute -right-2 top-0 hidden text-[8px] uppercase tracking-[0.3em] text-ink/25 xl:block">
                An evening · considered
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#DDE1D4] py-20 md:py-32">
        <div className="container-editorial relative">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <SectionNumber number="02" label="On the table" />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-6 max-w-[15ch] text-[clamp(2.8rem,5.2vw,5rem)]">
                  A menu that follows the weather.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link to="/menu" className="link-quiet shrink-0 py-4">
                View the full menu
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-0">
            <div className="relative lg:col-span-7">
              <div className="relative pb-16 md:pb-24 lg:pb-20">
                <Reveal className="w-[82%]">
                  <Link to={`/menu/${signatureDishes[0].slug}`} data-cursor-label="Dish" className="group block">
                    <div className="relative overflow-hidden">
                      <Img
                        name={signatureDishes[0].image}
                        alt={signatureDishes[0].name}
                        className="aspect-[4/5] w-full"
                        sizes="(max-width: 1024px) 82vw, 45vw"
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 z-10 bg-ivory/90 px-3 py-2 text-[8px] uppercase tracking-[0.2em] text-ink">
                        Signature · {signatureDishes[0].season}
                      </span>
                    </div>
                  </Link>
                </Reveal>

                <Reveal delay={0.12} className="absolute bottom-0 right-0 z-10 w-[45%] border-[6px] border-[#DDE1D4] md:w-[43%]">
                  <Link to={`/menu/${signatureDishes[2].slug}`} data-cursor-label="Dish" className="group block">
                    <div className="overflow-hidden">
                      <Img
                        name={signatureDishes[2].image}
                        alt={signatureDishes[2].name}
                        className="aspect-[3/4] w-full"
                        sizes="(max-width: 1024px) 45vw, 24vw"
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2 bg-[#DDE1D4] text-[8px] uppercase tracking-[0.16em] text-ink-muted">
                      {signatureDishes[2].name}
                    </p>
                  </Link>
                </Reveal>

                <div className="absolute bottom-2 left-4 z-20 flex h-24 w-24 -rotate-6 flex-col items-center justify-center rounded-full border border-gold/60 bg-[#DDE1D4] text-center md:h-28 md:w-28">
                  <StarMark className="h-3 w-3 text-gold" />
                  <p className="mt-1 font-display text-2xl leading-none">03</p>
                  <p className="mt-1 max-w-[72px] text-[7px] uppercase leading-relaxed tracking-[0.16em] text-ink-muted">
                    Signature plates
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-5 lg:-ml-5 lg:mt-16">
              <Reveal delay={0.1}>
                <div className="relative flex flex-col bg-olive p-7 text-ivory md:p-9 lg:min-h-[590px] lg:p-10">
                  <div className="absolute inset-x-0 top-0 h-px bg-gold/60" aria-hidden="true" />
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <Eyebrow dark>The signature plates</Eyebrow>
                      <p className="mt-3 max-w-[13ch] font-display text-[clamp(1.7rem,2.6vw,2.35rem)] italic leading-[1.1]">
                        Winter, on a plate.
                      </p>
                    </div>
                    <span className="font-display text-3xl italic leading-none text-gold">II</span>
                  </div>

                  <div className="mt-8">
                    {signatureDishes.map((dish, index) => (
                      <Link
                        key={dish.slug}
                        to={`/menu/${dish.slug}`}
                        data-cursor-label="Dish"
                        className="group grid grid-cols-[1.8rem_1fr_auto] gap-3 border-t border-ivory/15 py-5 last:border-b"
                      >
                        <span className="pt-1 font-display text-sm italic text-gold">0{index + 1}</span>
                        <div>
                          <p className="font-display text-[1.2rem] leading-snug transition-colors group-hover:text-gold">
                            {dish.name}
                          </p>
                          <p className="mt-1 text-[7px] uppercase tracking-[0.17em] text-ivory/60">
                            {menuCategories.find((entry) => entry.id === dish.category)?.label} · {dish.season}
                          </p>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <span className="text-[10px] tabular-nums text-ivory/60">{formatPrice(dish.price)}</span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.2}
                            className="text-ivory/35 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="flex flex-wrap items-end justify-between gap-5 border-t border-ivory/15 pt-5">
                      <div>
                        <p className="text-[7px] uppercase tracking-[0.18em] text-ivory/60">Tasting menus from</p>
                        <p className="mt-1 font-display text-2xl">{formatPrice(tastingMenus[0].price)}</p>
                      </div>
                      <Button to="/menu" variant="light" size="sm">
                        Explore the menu
                      </Button>
                    </div>
                    <p className="mt-4 max-w-[32ch] text-[10px] leading-relaxed text-ivory/60">
                      Eleven courses, written after the deliveries arrive. Wine pairing chosen by Ingrid.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15} className="mt-10 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <StarMark className="h-3 w-3 text-gold" />
              <p className="text-[10px] leading-relaxed text-ink-muted">
                Seasonal plates, served at lunch and at the bar. The full evening is eleven courses.
              </p>
            </div>
            <Link
              to="/reservations"
              className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-olive"
            >
              Set the table
              <ArrowRight size={13} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-ivory md:py-32">
        <Watermark
          text="FIRE"
          fill="#F5F1E8"
          className="absolute -right-20 top-1/2 hidden h-[26vw] w-[52vw] -translate-y-1/2 opacity-[0.04] lg:block"
        />
        <div className="container-editorial">
          <div className="grid gap-14 md:grid-cols-12 md:items-center md:gap-8">
            <div className="md:col-span-5">
              <Reveal>
                <SectionNumber number="03" label="The kitchen" dark />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-9 text-[clamp(2.8rem,4.9vw,4.8rem)] leading-[0.98]">
                  The kitchen is a quiet room with a <em className="text-gold">loud fire.</em>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 max-w-md text-[13px] leading-[1.95] text-ivory/65">
                  <p>
                    There are no induction hobs at Vespera, no sous-vide drawers, no short cuts. There is fire,
                    salt, time, and a team of eleven who have chosen to work this way. The menu is written after the
                    deliveries arrive, not before.
                  </p>
                  <p className="mt-5">
                    We cook what is good that morning. Some dishes stay for years; others appear for a week.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 flex flex-wrap gap-5">
                  <Button to="/philosophy" variant="light">
                    Our culinary philosophy
                  </Button>
                  <Button to="/team" variant="ghost" className="text-ivory hover:border-ivory/30" arrow>
                    Meet the team
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-12 flex items-center gap-8 border-t border-ivory/15 pt-6">
                  <div>
                    <p className="font-display text-2xl italic text-gold">Elias</p>
                    <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-ivory/60">Chef & co-founder</p>
                  </div>
                  <p className="max-w-[240px] text-[11px] italic leading-relaxed text-ivory/60">
                    “Fire is not a technique. It is a conversation. You have to listen to it.”
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="relative md:col-span-7 md:pl-6 lg:pl-14">
              <Reveal delay={0.1}>
                <div className="relative">
                  <Parallax className="aspect-[4/3] w-full" strength={22}>
                    <Img
                      name="team-cooking"
                      alt="Chefs working at the pass during service"
                      className="h-full w-full"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  </Parallax>
                  <div className="pointer-events-none absolute inset-0 bg-ink/10" aria-hidden="true" />
                  <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-ink/75 px-4 py-3 text-[9px] uppercase tracking-[0.18em] text-ivory/65">
                    <span className="h-1 w-1 bg-gold" aria-hidden="true" />
                    Service · Tuesday to Saturday
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2} className="absolute -bottom-10 left-0 w-[180px] border-[6px] border-ink md:-bottom-14 md:w-[220px] lg:left-2">
                <Img name="plating-tweezers" alt="Plating at the pass" className="aspect-square w-full" sizes="220px" />
                <p className="bg-ink pt-2 text-[8px] uppercase tracking-[0.18em] text-ivory/60">The last detail</p>
              </Reveal>
              <span className="vertical-label absolute -right-2 top-4 hidden text-[8px] uppercase tracking-[0.3em] text-ivory/20 xl:block">
                55°40′N · 12°34′E
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory py-20 md:py-32">
        <Watermark
          text="HIBERNAL"
          className="absolute inset-x-0 top-10 h-[17vw] max-h-[280px] min-h-[90px] opacity-[0.045]"
        />
        <div className="container-editorial relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative mx-auto w-[82%] max-w-[430px]">
                  <div className="arch overflow-hidden border border-ink/10">
                    <Img
                      name="dish-scallop"
                      alt="Scallop with lovage, from the winter menu"
                      className="aspect-[3/4] w-full"
                      sizes="(max-width: 1024px) 80vw, 30vw"
                    />
                  </div>
                  <div className="absolute -bottom-5 -right-3 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-gold/50 bg-ivory text-center md:h-32 md:w-32">
                    <StarMark className="h-3 w-3 text-gold" />
                    <p className="mt-1 font-display text-2xl text-ink md:text-3xl">{daysLeft}</p>
                    <p className="text-[7px] uppercase tracking-[0.18em] text-ink-muted">days left</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <SectionNumber number="04" label="The winter table" />
              </Reveal>
              <Reveal delay={0.05}>
                <p className="eyebrow mt-8 text-olive">{seasonal.season}</p>
                <h2 className="display mt-3 text-[clamp(3.2rem,6vw,6rem)]">
                  Hibernal
                  <span className="ml-4 align-middle font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold">11 courses</span>
                </h2>
                <p className="mt-6 max-w-lg text-[13.5px] leading-[1.95] text-ink-muted">{seasonal.intro}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 grid grid-cols-1 gap-x-8 border-t border-ink/15 sm:grid-cols-2">
                  {seasonal.courses.slice(0, 4).map((course) => (
                    <div key={course.no} className="flex items-baseline gap-3 border-b border-ink/10 py-3.5">
                      <span className="text-[9px] tracking-[0.14em] text-gold">{course.no}</span>
                      <span className="text-[12px] leading-snug text-ink/70">{course.title}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <p className="font-display text-2xl">{formatPrice(tastingMenus[1].price)} <span className="font-sans text-[9px] uppercase tracking-[0.16em] text-ink-muted">per guest</span></p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">Wine pairing {formatPrice(tastingMenus[1].pairing)}</p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button to="/seasonal" variant="solid">
                    Explore Hibernal
                  </Button>
                  <Button to="/reservations" variant="outline">
                    Reserve
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <Reveal className="md:col-span-4">
              <div className="relative">
                <Parallax className="aspect-[4/5] w-full" strength={20}>
                  <Img
                    name="chef-elias"
                    alt="Chef Elias Vestergaard at work in the kitchen"
                    className="h-full w-full"
                    sizes="(max-width: 768px) 100vw, 32vw"
                  />
                </Parallax>
                <div className="pointer-events-none absolute -right-3 -top-3 h-full w-full border border-gold/30" aria-hidden="true" />
              </div>
            </Reveal>
            <div className="md:col-span-7 md:col-start-6">
              <Reveal>
                <SectionNumber number="05" label="The people" />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-7 text-[clamp(2.8rem,5.6vw,5.6rem)]">{chef.name}</h2>
                <p className="eyebrow mt-3 text-olive">{chef.role} · since 2016</p>
                <p className="mt-7 max-w-xl font-display text-[clamp(1.45rem,2vw,1.9rem)] italic leading-[1.45] text-ink/80">
                  “{chef.quote}”
                </p>
                <p className="mt-6 max-w-lg text-[13px] leading-[1.9] text-ink-muted">{chef.bio}</p>
                <div className="mt-8 flex items-center gap-8">
                  <Link to="/team" className="link-quiet">
                    Meet the team
                  </Link>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Eleven in the kitchen · nineteen on the floor</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-20 md:py-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 pb-10 sm:flex-row sm:items-end">
            <div>
              <Reveal>
                <SectionNumber number="06" label="The room, the food, the hands" />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.4rem)]">Between the courses.</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link to="/gallery" className="link-quiet">
                Enter the gallery
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-12 md:gap-6">
            <Reveal className="md:col-span-5">
              <Link to="/gallery" className="group block">
                <div className="overflow-hidden">
                  <Img name="dish-duck" alt="Aged duck being served" className="aspect-[5/4] w-full" sizes="(max-width: 768px) 100vw, 40vw" imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.17em] text-ink-muted">
                  <span>Aged duck, quince &amp; juniper</span>
                  <span>Food</span>
                </p>
              </Link>
            </Reveal>
            <Reveal delay={0.08} className="md:col-span-4 md:pt-16">
              <Link to="/gallery" className="group block">
                <div className="overflow-hidden">
                  <Img name="dining-window" alt="A table set by the window" className="aspect-[3/4] w-full" sizes="(max-width: 768px) 100vw, 30vw" imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.17em] text-ink-muted">
                  <span>Table nine, before service</span>
                  <span>Room</span>
                </p>
              </Link>
            </Reveal>
            <Reveal delay={0.16} className="md:col-span-3 md:pt-6">
              <Link to="/gallery" className="group block">
                <div className="overflow-hidden">
                  <Img name="service-canapes" alt="Canapés being passed at dusk" className="aspect-[3/4] w-full" sizes="(max-width: 768px) 100vw, 25vw" imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.17em] text-ink-muted">
                  <span>Canapés, passed at dusk</span>
                  <span>Hands</span>
                </p>
              </Link>
              <div className="mt-8 hidden border-t border-olive/20 pt-5 md:block">
                <p className="font-display text-xl italic leading-tight text-ink/70">“The room is set before the first guest arrives. So is the welcome.”</p>
                <p className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink-muted">Jonas Bjerre · restaurant director</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-32">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-5 border-b border-ink/15 pb-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <SectionNumber number="07" label="The journal" />
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="display mt-6 text-[clamp(2.8rem,5.2vw,5rem)]">Notes from the pass.</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link to="/journal" className="link-quiet">
                Read the journal
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <Link to={`/journal/${journal[0].slug}`} className="group block">
                <div className="overflow-hidden">
                  <Img
                    name={journal[0].image}
                    alt={journal[0].title}
                    className="aspect-[16/10] w-full"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                  <span className="text-gold">{journal[0].category}</span>
                  <span>{formatDate(journal[0].date)}</span>
                  <span>{journal[0].readTime}</span>
                </div>
                <h3 className="display mt-3 max-w-[18ch] text-[clamp(2rem,3.4vw,3.1rem)] transition-colors group-hover:text-olive">
                  {journal[0].title}
                </h3>
                <p className="mt-4 max-w-xl text-[13px] leading-[1.9] text-ink-muted">{journal[0].excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-3 border-b border-ink/25 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors group-hover:border-gold">
                  Read the story <ArrowRight size={13} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>

            <div className="lg:col-span-4 lg:col-start-9">
              {journal.slice(1).map((article, index) => (
                <Reveal key={article.slug} delay={0.06 * index}>
                  <Link to={`/journal/${article.slug}`} className="group grid grid-cols-[1fr_96px] items-start gap-5 border-b border-ink/12 py-6 first:pt-0">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.18em] text-gold">{article.category}</p>
                      <h3 className="mt-2 font-display text-[1.45rem] leading-tight transition-colors group-hover:text-olive">{article.title}</h3>
                      <p className="mt-2 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                        {formatDate(article.date)} · {article.readTime}
                      </p>
                    </div>
                    <div className="overflow-hidden">
                      <Img name={article.image} alt={article.title} className="aspect-square w-full" sizes="96px" imgClassName="transition-transform duration-[1.2s] ease-silk group-hover:scale-105" />
                    </div>
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={0.15}>
                <div className="mt-8 bg-cream p-6">
                  <StarMark className="h-3 w-3 text-gold" />
                  <p className="mt-3 font-display text-[1.35rem] leading-snug text-ink/80">
                    A letter from the kitchen, a few times a year.
                  </p>
                  <Link to="/journal" className="mt-4 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-olive">
                    All stories <ArrowUpRight size={12} strokeWidth={1.3} />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-ink text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[360px] overflow-hidden lg:col-span-7 lg:min-h-[620px]">
            <Img name="dining-reflection" alt="Candlelight reflected in glassware at a set table" className="absolute inset-0 h-full w-full" sizes="(max-width: 1024px) 100vw, 58vw" />
            <div className="absolute inset-0 bg-ink/25" aria-hidden="true" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-ink/70 px-4 py-3 text-[9px] uppercase tracking-[0.18em] text-ivory/65">
              <span className="h-1 w-1 bg-gold" aria-hidden="true" />
              The dining room · 17:30
            </div>
          </div>
          <div className="relative flex flex-col justify-center px-6 py-16 md:px-12 lg:col-span-5 lg:px-14 lg:py-20 xl:px-20">
            <Reveal>
              <Eyebrow dark>The table</Eyebrow>
              <h2 className="display mt-6 text-[clamp(2.8rem,4.5vw,4.6rem)]">
                Your evening,
                <br />
                <em className="text-gold">held.</em>
              </h2>
              <p className="mt-5 max-w-sm text-[12.5px] leading-[1.9] text-ivory/65">
                Tables open sixty days ahead. Choose a room and a date — we will do the rest.
              </p>
            </Reveal>

            <form className="mt-8 grid gap-5" onSubmit={submitQuick} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quick-location" className="mb-1 block text-[9px] uppercase tracking-[0.18em] text-ivory/60">
                    Room
                  </label>
                  <select
                    id="quick-location"
                    value={quick.location}
                    onChange={(event) => setQuick((current) => ({ ...current, location: event.target.value }))}
                    className="w-full border-0 border-b border-ivory/25 bg-transparent py-2.5 text-[13px] text-ivory outline-none focus:border-gold"
                  >
                    {locations.map((location) => (
                      <option key={location.slug} value={location.slug} className="bg-ink text-ivory">
                        {location.city}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quick-guests" className="mb-1 block text-[9px] uppercase tracking-[0.18em] text-ivory/60">
                    Guests
                  </label>
                  <select
                    id="quick-guests"
                    value={quick.guests}
                    onChange={(event) => setQuick((current) => ({ ...current, guests: event.target.value }))}
                    className="w-full border-0 border-b border-ivory/25 bg-transparent py-2.5 text-[13px] text-ivory outline-none focus:border-gold"
                  >
                    {[1, 2, 3, 4, 5, 6].map((guest) => (
                      <option key={guest} value={guest} className="bg-ink text-ivory">
                        {guest} {guest === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="quick-date" className="mb-1 block text-[9px] uppercase tracking-[0.18em] text-ivory/60">
                  Date
                </label>
                <input
                  id="quick-date"
                  type="date"
                  value={quick.date}
                  min={dateKey(new Date())}
                  max={dateKey(addDays(new Date(), 60))}
                  onChange={(event) => {
                    setQuick((current) => ({ ...current, date: event.target.value }))
                    if (quickError) setQuickError('')
                  }}
                  className="w-full border-0 border-b border-ivory/25 bg-transparent py-2.5 text-[13px] text-ivory outline-none [color-scheme:dark] focus:border-gold"
                  aria-invalid={Boolean(quickError)}
                />
                {quickError && <p className="mt-2 text-[11px] text-[#d8a596]" role="alert">{quickError}</p>}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <Button type="submit" variant="gold" className="w-full sm:w-auto">
                  Check availability
                </Button>
                <Link to="/reservations" className="link-line text-[9px] uppercase tracking-[0.18em] text-ivory/60 hover:text-ivory">
                  Full booking
                </Link>
              </div>
            </form>

            <div className="mt-10 flex items-center gap-4 border-t border-ivory/12 pt-5 text-[9px] uppercase tracking-[0.16em] text-ivory/60">
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 bg-gold" aria-hidden="true" /> Two Michelin stars
              </span>
              <span aria-hidden="true">·</span>
              <span>Tuesday – Saturday</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
