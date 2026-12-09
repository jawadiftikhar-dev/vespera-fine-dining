import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, Check } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { privateSpaces } from '../data/site'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'
import { EnquiryForm } from '../components/site/EnquiryForm'
import { Accordion } from '../components/ui/Accordion'

const faqs = [
  {
    q: 'How far ahead should we book?',
    a: 'Private rooms are usually reserved six to twelve weeks ahead, and further for December. We will always try to accommodate a shorter lead time if the room is free.',
  },
  {
    q: 'Can you create a bespoke menu?',
    a: 'Yes. Every private menu is written with the host. We can work within a price per guest, adapt for allergies and build a wine pairing to match. Menu choices are confirmed seven days before the event.',
  },
  {
    q: 'What is required to confirm a booking?',
    a: 'A 25% deposit and a signed event agreement. The balance is due fourteen days before the event. Guest numbers are confirmed seven days ahead; the final number is the minimum charged.',
  },
  {
    q: 'Do rooms have audio-visual equipment?',
    a: 'The River Room has a projector and screen. The Grain Room can be set with a screen and microphone on request. The Cellar and The Salon are intentionally without screens.',
  },
]

export default function PrivateDiningPage() {
  usePageMeta(
    'Private dining & events',
    'Private dining at Vespera: The Grain Room and The Cellar in Copenhagen, The River Room in Aarhus and The Salon in Stockholm. Menus from 1,450 kr.',
    { image: '/images/long-table-1100.webp' },
  )
  const [preferred, setPreferred] = useState('')
  const formRef = useRef<HTMLDivElement>(null)

  const chooseSpace = (name: string) => {
    setPreferred(name)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero
        eyebrow="Private dining · Events"
        title={
          <>
            A room
            <br />
            of <em className="text-gold">your own.</em>
          </>
        }
        intro="Dinner for ten in the cellar, a long lunch by the river, a celebration that takes the whole room. We have four private spaces and one fire to share."
        image="long-table"
        imageAlt="A long private dining table set for a celebration"
        imageAspect="aspect-[5/4]"
        meta={[
          { label: 'Private rooms', value: 'Four rooms · three cities' },
          { label: 'Menus from', value: '1,450 kr. per guest' },
          { label: 'Enquiries', value: 'events@vespera.dk' },
        ]}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-10 border-b border-ink/12 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionNumber number="01" label="The private rooms" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="font-display text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.35] text-ink/85">
                A private room should feel like the restaurant, only more so: the same fire, the same bread, the same
                quiet attention — with no one else at the next table.
              </p>
              <p className="mt-5 max-w-xl text-[12.5px] leading-[1.9] text-ink-muted">
                Our events team works with you on the menu, the wine and the pace of the evening. Rooms are available
                for lunch and dinner, and the full restaurant can be taken for larger celebrations.
              </p>
            </div>
          </div>

          <div className="mt-14 space-y-16 md:space-y-24">
            {privateSpaces.map((space, index) => (
              <div key={space.slug} className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
                <Reveal className={index % 2 === 1 ? 'mx-auto w-full max-w-[620px] lg:order-2 lg:col-span-6 lg:col-start-7 lg:mx-0 lg:max-w-none' : 'mx-auto w-full max-w-[620px] lg:col-span-6 lg:mx-0 lg:max-w-none'}>
                  <div className="overflow-hidden">
                    <Img
                      name={space.image}
                      alt={`${space.name}, ${space.location}`}
                      className={index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[5/4]'}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </div>
                  <p className="mt-2.5 text-[8px] uppercase tracking-[0.18em] text-ink-muted">{space.location} · private dining</p>
                </Reveal>
                <div className={index % 2 === 1 ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5 lg:col-start-8'}>
                  <Reveal delay={0.05}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-sm italic text-gold">0{index + 1}</span>
                      <span className="h-px w-8 bg-gold/40" aria-hidden="true" />
                      <span className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">{space.seats}</span>
                    </div>
                    <h2 className="display mt-4 text-[clamp(2.2rem,4vw,3.8rem)]">{space.name}</h2>
                    <p className="mt-4 text-[12.5px] leading-[1.9] text-ink-muted">{space.description}</p>
                    <ul className="mt-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {space.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-[10.5px] text-ink-muted">
                          <span className="h-1 w-1 bg-gold" aria-hidden="true" /> {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <p className="font-display text-xl text-olive">{space.price}</p>
                      <button
                        type="button"
                        onClick={() => chooseSpace(space.name)}
                        className="inline-flex items-center gap-2 border-b border-ink/30 pb-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-gold hover:text-olive"
                      >
                        Enquire about this room <ArrowDown size={12} strokeWidth={1.3} />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionNumber number="02" label="The practicalities" />
            <h2 className="display mt-5 text-[clamp(2.4rem,4.3vw,4rem)]">A few things to know.</h2>
            <p className="mt-5 max-w-md text-[12.5px] leading-[1.9] text-ink-muted">
              We keep the planning simple. A single point of contact, a clear proposal, and a menu written for your
              table.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { title: 'Menus', text: 'From 1,450 kr. per guest for lunch, 1,650 kr. for dinner. Wine pairing from 950 kr.' },
                { title: 'Deposit', text: '25% on booking, balance fourteen days before. Guest numbers confirmed seven days ahead.' },
                { title: 'Timings', text: 'Lunch from 12:00, dinner from 17:30. Rooms are yours for three hours unless agreed otherwise.' },
                { title: 'Buyouts', text: 'The full Copenhagen room seats 34. Larger celebrations can be arranged across rooms.' },
              ].map((item) => (
                <div key={item.title} className="border-t border-ink/15 pt-4">
                  <div className="flex items-center gap-2">
                    <Check size={11} strokeWidth={1.4} className="text-gold" />
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em]">{item.title}</p>
                  </div>
                  <p className="mt-2 text-[10.5px] leading-relaxed text-ink-muted">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-ink/15 pt-5">
              <Link to="/private-dining#enquire" className="link-quiet hidden sm:inline-flex">Enquire below</Link>
              <Link to="/faq" className="link-quiet">Read the FAQ</Link>
              <Link to="/gallery" className="link-quiet">See the rooms</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="enquire" ref={formRef} className="scroll-mt-24 bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Enquire</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2.6rem,4.4vw,4rem)]">
                Tell us about
                <br />
                <em className="text-gold">the evening.</em>
              </h2>
              <p className="mt-5 max-w-sm text-[12px] leading-[1.9] text-ink-muted">
                A date, a rough guest count, and what you have in mind. We will come back with a room, a menu and a
                proposal.
              </p>
              <div className="mt-8 border-t border-ink/12 pt-5">
                <div className="flex items-center gap-2">
                  <StarMark className="h-2.5 w-2.5 text-gold" />
                  <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Prefer to speak?</p>
                </div>
                <p className="mt-2 text-[12px]">+45 33 12 41 00</p>
                <a href="mailto:events@vespera.dk" className="text-[12px] underline underline-offset-4 hover:text-olive">events@vespera.dk</a>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <EnquiryForm kind="private" preset={preferred} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16 md:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">Before you ask.</h2>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                A few practical answers. For anything else, write to us — a real person answers.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              {faqs.map((faq) => (
                <Accordion key={faq.q} question={faq.q}>{faq.a}</Accordion>
              ))}
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/reservations" variant="outline">Book a standard table</Button>
                <Button to="/catering" variant="ghost">Catering at home</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
