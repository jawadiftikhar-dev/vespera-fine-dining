import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { locations } from '../data/locations'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { RoomMap } from '../components/site/RoomMap'
import NotFoundPage from './NotFoundPage'

const neighbourhood: Record<string, { name: string; note: string }[]> = {
  copenhagen: [
    { name: 'Nyhavn', note: 'A five-minute walk along the water. Go early, before the tour boats.' },
    { name: 'Designmuseum Danmark', note: 'Danish furniture and craft, ten minutes inland.' },
    { name: 'The Opera House', note: 'Across the harbour; a beautiful walk after dinner.' },
  ],
  aarhus: [
    { name: 'ARoS', note: 'Your Rainbow Panorama, eight minutes on foot.' },
    { name: 'The Latin Quarter', note: 'Small streets, old bookshops and good coffee.' },
    { name: 'Havnebadet', note: 'The harbour bath, for a swim before dinner in summer.' },
  ],
  stockholm: [
    { name: 'Fotografiska', note: 'Photography and a view across the water, twenty minutes away.' },
    { name: 'Mariaberget', note: 'The best empty streets in Södermalm, just behind us.' },
    { name: 'Monteliusvägen', note: 'A short walk for the view at dusk. Worth the detour.' },
  ],
}

export default function LocationPage() {
  const { slug } = useParams()
  const location = locations.find((entry) => entry.slug === slug)
  usePageMeta(
    location ? `${location.name}` : 'Location not found',
    location ? `${location.name}: ${location.address}, ${location.postal}. Opening hours, private dining and reservations.` : 'This room could not be found.',
    {
      image: location ? `/images/${location.image}-1100.webp` : undefined,
      noindex: !location,
    },
  )

  if (!location) return <NotFoundPage />

  const other = locations.filter((entry) => entry.slug !== location.slug)
  const now = new Date()
  const day = now.getDay()
  const openTonight = day >= 2 && day <= 6
  const places = neighbourhood[location.slug] ?? []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Restaurant',
            name: location.name,
            address: {
              '@type': 'PostalAddress',
              streetAddress: location.address,
              postalCode: location.postal.split(' ')[0],
              addressLocality: location.city,
              addressCountry: location.country === 'Denmark' ? 'DK' : 'SE',
            },
            telephone: location.phone,
            servesCuisine: 'Nordic',
            priceRange: '$$$$',
          }),
        }}
      />
      <PageHero
        eyebrow={`Room 0${locations.findIndex((entry) => entry.slug === location.slug) + 1} · ${location.country}`}
        title={
          <>
            Vespera
            <br />
            <em className="text-gold">{location.city}</em>
          </>
        }
        intro={location.description}
        image={location.image}
        imageAlt={`The dining room at ${location.name}`}
        tone="ink"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Address', value: `${location.address}, ${location.postal}` },
          { label: 'Opened', value: location.opened },
          { label: 'Seats', value: `${location.seats} in the room` },
        ]}
      />

      <section className="bg-ivory pb-10 pt-14 md:pb-16 md:pt-20">
        <div className="container-editorial">
          <div className="grid gap-10 border-b border-ink/12 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className={openTonight ? 'h-2 w-2 rounded-full bg-gold' : 'h-2 w-2 rounded-full bg-ink/20'} aria-hidden="true" />
                <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                  {openTonight ? 'Open this evening' : 'Closed this evening'}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  to={`/reservations?location=${location.slug}`}
                  className="group inline-flex items-center gap-3 border border-ink bg-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-olive"
                >
                  Reserve at {location.city}
                  <ArrowUpRight size={12} strokeWidth={1.3} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link to="/private-dining" className="link-quiet self-center">Private dining</Link>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-[13.5px] leading-[1.95] text-ink-muted">{location.longDescription}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {location.features.map((feature) => (
                  <span key={feature} className="border border-ink/15 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.14em] text-ink-muted">{feature}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="mx-auto w-full max-w-[560px] lg:col-span-5 lg:mx-0 lg:max-w-none">
              <Reveal>
                <Img name={location.imageLead ?? location.image} alt={`Interior detail at ${location.name}`} className="aspect-[4/5] w-full" sizes="(max-width: 1024px) 100vw, 40vw" />
                <p className="mt-3 text-[8px] uppercase tracking-[0.18em] text-ink-muted">The room, {location.city}</p>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Eyebrow>Plan your visit</Eyebrow>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Clock size={13} strokeWidth={1.2} className="text-gold" />
                    <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em]">Opening hours</h2>
                  </div>
                  <dl className="mt-3 space-y-2">
                    {location.hours.map((entry) => (
                      <div key={entry.day} className="flex justify-between gap-3 border-b border-ink/8 pb-2 text-[10.5px]">
                        <dt className="text-ink-muted">{entry.day}</dt>
                        <dd className="text-right text-ink/70">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin size={13} strokeWidth={1.2} className="text-gold" />
                    <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em]">Find us</h2>
                  </div>
                  <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                    {location.address}
                    <br />
                    {location.postal}
                    <br />
                    {location.country}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {location.transport.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[10px] leading-relaxed text-ink-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Phone size={13} strokeWidth={1.2} className="text-gold" />
                    <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em]">Speak to us</h2>
                  </div>
                  <a href={`tel:${location.phone.replace(/\s/g, '')}`} className="mt-2 inline-block py-1.5 text-[12px] hover:text-olive">{location.phone}</a>
                  <a href={`mailto:${location.email}`} className="block py-1.5 text-[11px] text-ink-muted underline underline-offset-4 hover:text-olive">{location.email}</a>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <StarMark className="h-3 w-3 text-gold" />
                    <h2 className="text-[9px] font-semibold uppercase tracking-[0.18em]">Good to know</h2>
                  </div>
                  <p className="mt-3 text-[10.5px] leading-relaxed text-ink-muted">
                    {location.seats} seats. {location.opened}. The bar keeps a small number of tables for walk-ins
                    each evening; arrive early or call ahead.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <RoomMap location={location} />
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-14 md:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The neighbourhood</Eyebrow>
            <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">Before or after.</h2>
            <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-ink-muted">
              Three places we send guests, and go ourselves on a day off.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid gap-0 sm:grid-cols-3">
              {places.map((place, index) => (
                <div key={place.name} className="border-t border-ink/15 py-5 sm:border-b sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
                  <span className="font-display text-sm italic text-gold">0{index + 1}</span>
                  <h3 className="mt-2 font-display text-lg leading-tight">{place.name}</h3>
                  <p className="mt-1.5 text-[10px] leading-relaxed text-ink-muted">{place.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-5">
            <div>
              <Eyebrow>Elsewhere</Eyebrow>
              <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">The other rooms.</h2>
            </div>
            <Link to="/locations" className="link-quiet text-[9px]">All locations</Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            {other.map((entry) => (
              <Link key={entry.slug} to={`/locations/${entry.slug}`} className="group grid grid-cols-[120px_1fr] items-center gap-5">
                <div className="overflow-hidden">
                  <Img name={entry.image} alt={entry.name} className="aspect-square w-full" sizes="120px" imgClassName="transition-transform duration-[1.3s] ease-silk group-hover:scale-105" />
                </div>
                <div>
                  <p className="text-[8px] uppercase tracking-[0.16em] text-gold">{entry.country}</p>
                  <h3 className="mt-1 font-display text-2xl">{entry.city}</h3>
                  <p className="mt-1 text-[10px] text-ink-muted">{entry.address}, {entry.postal}</p>
                  <span className="mt-2 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.16em] text-ink-muted group-hover:text-ink">Explore <ArrowUpRight size={10} strokeWidth={1.3} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-between gap-5 border-t border-ink/12 pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4 text-[10px] text-ink-muted">
              <Mail size={13} strokeWidth={1.2} className="text-gold" />
              <span>Questions about a visit? Write to <a href="mailto:hello@vespera.dk" className="underline underline-offset-4 hover:text-ink">hello@vespera.dk</a></span>
            </div>
            <Button to={`/reservations?location=${location.slug}`} variant="solid">Reserve at {location.city}</Button>
          </div>
        </div>
      </section>
    </>
  )
}
