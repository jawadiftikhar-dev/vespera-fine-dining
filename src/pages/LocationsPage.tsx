import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { locations } from '../data/locations'
import { PageHero } from '../components/site/PageHero'
import { PinsMap } from '../components/site/PinsMap'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

export default function LocationsPage() {
  usePageMeta(
    'Our locations',
    'Visit Vespera in Copenhagen, Aarhus and Stockholm. Addresses, opening hours, transport and table reservations for each room.',
    { image: '/images/dining-grand-1100.webp' },
  )

  return (
    <>
      <PageHero
        eyebrow="Visit · Three rooms"
        title={
          <>
            Three rooms,
            <br />
            one <em className="text-gold">fire.</em>
          </>
        }
        intro="Copenhagen on the harbour, Aarhus by the river, Stockholm in the low light of Södermalm. The menus change with the room; the welcome does not."
        image="dining-grand"
        imageAlt="The dining room at Vespera Copenhagen"
        imageAspect="aspect-[5/4]"
        layout="editorial"
        meta={[
          { label: 'Copenhagen', value: 'Havnegade 41 · 34 seats' },
          { label: 'Aarhus', value: 'Åboulevarden 19 · 46 seats' },
          { label: 'Stockholm', value: 'Hornsgatan 28 · 38 seats' },
        ]}
      />

      <section className="bg-[#DDE1D4] py-16 md:py-24">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/15 pb-6">
            <div>
              <SectionNumber number="01" label="The north" />
              <h2 className="display mt-4 text-[clamp(2.2rem,3.8vw,3.4rem)]">Find your way to us.</h2>
            </div>
            <p className="max-w-[300px] text-[10px] leading-relaxed text-ink-muted">
              Hover or tap a marker to open the room. All three are a short walk from the water or the metro.
            </p>
          </div>
          <Reveal className="mt-8">
            <PinsMap className="h-[420px] w-full md:h-[560px]" />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="space-y-16 md:space-y-24">
            {locations.map((location, index) => (
              <div key={location.slug} className="grid items-center gap-10 lg:grid-cols-12">
                <Reveal className={index === 1 ? 'mx-auto w-full max-w-[620px] lg:order-2 lg:col-span-6 lg:col-start-7 lg:mx-0 lg:max-w-none' : 'mx-auto w-full max-w-[620px] lg:col-span-6 lg:mx-0 lg:max-w-none'}>
                  <Link to={`/locations/${location.slug}`} className="group block">
                    <div className="overflow-hidden">
                      <Img
                        name={location.image}
                        alt={location.name}
                        className={index === 1 ? 'aspect-[4/3]' : 'aspect-[5/4]'}
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Room 0{index + 1} · {location.opened}</p>
                      <span className="text-[8px] uppercase tracking-[0.16em] text-gold">{location.features[0]}</span>
                    </div>
                  </Link>
                </Reveal>
                <div className={index === 1 ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5 lg:col-start-8'}>
                  <Reveal delay={0.06}>
                    <Eyebrow>{location.country}</Eyebrow>
                    <h2 className="display mt-3 text-[clamp(2.7rem,4.8vw,4.6rem)]">{location.city}</h2>
                    <p className="mt-4 max-w-md text-[12.5px] leading-[1.9] text-ink-muted">{location.description}</p>
                    <div className="mt-6 space-y-3 border-t border-ink/12 pt-5">
                      <div className="flex items-start gap-3">
                        <MapPin size={14} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                        <p className="text-[11.5px] leading-relaxed text-ink-muted">{location.address}, {location.postal}</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock size={14} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                        <div className="text-[11.5px] leading-relaxed text-ink-muted">
                          {location.hours[0].day}: {location.hours[0].time}
                          <br />
                          {location.hours[1].day}: {location.hours[1].time}
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <Link
                        to={`/reservations?location=${location.slug}`}
                        className="group inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-olive"
                      >
                        Book {location.city}
                        <ArrowUpRight size={12} strokeWidth={1.3} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                      <Link to={`/locations/${location.slug}`} className="link-quiet">Explore the room</Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-14 text-ivory md:py-20">
        <div className="container-editorial">
          <div className="grid gap-8 border-b border-ivory/12 pb-8 md:grid-cols-3">
            <div>
              <Eyebrow dark>Between the rooms</Eyebrow>
              <p className="mt-3 font-display text-2xl">It is a small part of the world.</p>
            </div>
            <div className="md:col-span-2">
              <div className="grid gap-5 sm:grid-cols-3">
                {[
                  { route: 'Copenhagen → Aarhus', time: '3 h 05', mode: 'Train, hourly' },
                  { route: 'Copenhagen → Stockholm', time: '5 h 15', mode: 'Direct train' },
                  { route: 'Aarhus → Stockholm', time: '6 h 40', mode: 'Train, one change' },
                ].map((item) => (
                  <div key={item.route}>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ivory/60">{item.route}</p>
                    <p className="mt-1 font-display text-xl">{item.time}</p>
                    <p className="text-[9px] uppercase tracking-[0.14em] text-ivory/60">{item.mode}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-ivory/60">
              <StarMark className="h-2.5 w-2.5 text-gold" /> One fire, three kitchens
            </p>
            <Link to="/contact" className="text-[9px] uppercase tracking-[0.16em] text-ivory/65 transition-colors hover:text-ivory">Questions about visiting? Talk to us →</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16">
        <div className="container-editorial flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <Eyebrow>The next evening</Eyebrow>
            <p className="mt-3 max-w-xl font-display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-tight">A table in the room that suits you.</p>
          </div>
          <Button to="/reservations" variant="solid">Reserve a table</Button>
        </div>
      </section>
    </>
  )
}
