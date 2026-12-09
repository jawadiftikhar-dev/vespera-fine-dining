import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Truck } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cateringPackages } from '../data/site'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'
import { EnquiryForm } from '../components/site/EnquiryForm'
import { Button } from '../components/ui/Button'

const process = [
  { no: '01', title: 'Tell us the occasion', text: 'A date, a guest count, a budget and anything that matters. We will tell you honestly what is possible.' },
  { no: '02', title: 'A menu, written for you', text: 'We propose a menu built from the season. You taste, adjust and confirm. Wine pairings are chosen by Ingrid.' },
  { no: '03', title: 'We prepare everything', text: 'The kitchen cooks on the day. Bread is baked that morning, canapés assembled at the last moment.' },
  { no: '04', title: 'Delivered, or served', text: 'Collect in linen-lined boxes, have it delivered, or have our team cook and serve on site.' },
]

const testimonials = [
  {
    quote: 'Vespera catered our wedding for sixty. It felt like the restaurant had been moved into the garden — the same warmth, the same precision, none of the stress.',
    name: 'Freya & Thomas',
    detail: 'Wedding · Copenhagen · August 2026',
  },
  {
    quote: 'We ordered the Evening Table for a board dinner. Everything arrived labelled, beautiful and genuinely easy. The wine notes were a lovely touch.',
    name: 'Nadia Al-Mansour',
    detail: 'Company dinner · Aarhus · October 2026',
  },
]

export default function CateringPage() {
  usePageMeta(
    'Catering',
    'Vespera catering for offices, celebrations and weddings: morning tables, long lunches, evening menus and full-service events across Copenhagen, Aarhus and Stockholm.',
    { image: '/images/service-canapes-1100.webp' },
  )
  const [preferred, setPreferred] = useState('')
  const formRef = useRef<HTMLDivElement>(null)

  const choose = (name: string) => {
    setPreferred(name)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero
        eyebrow="Catering · At home or on site"
        title={
          <>
            Your table,
            <br />
            <em className="text-gold">anywhere.</em>
          </>
        }
        intro="The Vespera kitchen, brought to your office, garden or dining room. Simple mornings, long lunches and evenings that feel like the restaurant — without the journey."
        image="service-canapes"
        imageAlt="Canapés being prepared for a Vespera event"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Minimum', value: '8 – 20 guests' },
          { label: 'Notice', value: '48 hours for pantry & lunch' },
          { label: 'Area', value: 'Copenhagen · Aarhus · Stockholm' },
        ]}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-10 border-b border-ink/12 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionNumber number="01" label="What we bring" />
              <h2 className="display mt-5 text-[clamp(2.6rem,4.4vw,4rem)]">The restaurant, delivered.</h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[13px] leading-[1.9] text-ink-muted">
                We cook the same food for your table that we cook in the dining room. Everything is packed to travel
                properly, labelled with simple finishing notes, and delivered in linen and recycled board. If you
                would like our team to stay and serve, we can arrange that too.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                <span className="flex items-center gap-2"><Truck size={13} strokeWidth={1.2} className="text-gold" /> City-wide delivery</span>
                <span className="flex items-center gap-2"><Check size={13} strokeWidth={1.2} className="text-gold" /> Full-service option</span>
                <span className="flex items-center gap-2"><StarMark className="h-2 w-2 text-gold" /> Menu cards included</span>
              </div>
            </div>
          </div>

          <div className="mt-10">
            {cateringPackages.map((pack, index) => (
              <Reveal key={pack.name} delay={index * 0.04}>
                <div className="grid gap-4 border-b border-ink/12 py-7 md:grid-cols-[50px_1.1fr_1.5fr_auto] md:items-center md:gap-8">
                  <span className="font-display text-sm italic text-gold">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-[1.6rem] leading-tight">{pack.name}</h3>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink-muted">{pack.minimum} minimum</p>
                  </div>
                  <div>
                    <p className="text-[11.5px] leading-relaxed text-ink-muted">{pack.description}</p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {pack.includes.map((item) => (
                        <span key={item} className="text-[9px] text-ink-muted">· {item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-5 md:flex-col md:items-end md:gap-2">
                    <p className="text-[12px] font-medium text-olive">{pack.price}</p>
                    <button type="button" onClick={() => choose(pack.name)} className="inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted hover:text-ink">
                      Choose <ArrowRight size={11} strokeWidth={1.3} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16 md:py-24">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/15 pb-6">
            <div>
              <SectionNumber number="02" label="How it works" />
              <h2 className="display mt-4 text-[clamp(2.2rem,3.8vw,3.4rem)]">Four steps, no fuss.</h2>
            </div>
            <p className="max-w-[260px] text-[10px] leading-relaxed text-ink-muted">
              From the first message to the last plate. We will keep you informed, but not overwhelmed.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step.no} delay={index * 0.06}>
                <div className="flex h-full flex-col border-b border-ink/12 py-7 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                  <span className="font-display text-sm italic text-gold">{step.no}</span>
                  <h3 className="mt-3 font-display text-[1.35rem] leading-tight">{step.title}</h3>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <Img name="pastry-canapes" alt="Petits fours prepared for an event" className="aspect-[4/3] w-full" sizes="(max-width: 1024px) 100vw, 48vw" />
              <div className="absolute -bottom-5 -right-3 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-ivory text-center">
                <div>
                  <StarMark className="mx-auto h-2.5 w-2.5 text-gold" />
                  <p className="mt-1 font-display text-xl">250+</p>
                  <p className="text-[6px] uppercase tracking-[0.16em] text-ink-muted">events a year</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>Kind words</Eyebrow>
            <blockquote className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.3rem)] italic leading-[1.45] text-ink/75">
              “{testimonials[0].quote}”
            </blockquote>
            <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-ink-muted">{testimonials[0].name} · {testimonials[0].detail}</p>
            <div className="mt-7 border-t border-ink/12 pt-5">
              <p className="font-display text-[1.15rem] italic leading-relaxed text-ink-muted">“{testimonials[1].quote}”</p>
              <p className="mt-2 text-[8px] uppercase tracking-[0.14em] text-ink-muted">{testimonials[1].name} · {testimonials[1].detail}</p>
            </div>
            <Link to="/reviews" className="link-quiet mt-6">Read all reviews</Link>
          </div>
        </div>
      </section>

      <section id="enquire" ref={formRef} className="scroll-mt-24 bg-cream py-16 md:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Enquire</Eyebrow>
            <h2 className="display mt-4 text-[clamp(2.5rem,4.2vw,3.9rem)]">Let’s plan the table.</h2>
            <p className="mt-5 max-w-sm text-[12px] leading-[1.9] text-ink-muted">
              Tell us the date, the guests and the feeling you want. We will send a proposal within two working days.
            </p>
            <div className="mt-8 space-y-2 text-[11px] text-ink-muted">
              <p className="flex items-center gap-2"><StarMark className="h-2 w-2 text-gold" /> Minimum 8 guests for most menus</p>
              <p className="flex items-center gap-2"><StarMark className="h-2 w-2 text-gold" /> 48 hours for pantry and lunch</p>
              <p className="flex items-center gap-2"><StarMark className="h-2 w-2 text-gold" /> One week for full-service events</p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm kind="catering" preset={preferred} />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14">
        <div className="container-editorial flex flex-col justify-between gap-5 border-t border-ink/12 pt-8 sm:flex-row sm:items-center">
          <p className="font-display text-[1.5rem] italic text-ink-muted">Prefer to come to us?</p>
          <div className="flex gap-3">
            <Button to="/private-dining" variant="solid">Private dining rooms</Button>
            <Button to="/reservations" variant="outline">Reserve a table</Button>
          </div>
        </div>
      </section>
    </>
  )
}
