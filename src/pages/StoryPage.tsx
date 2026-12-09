import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/meta'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Parallax } from '../components/ui/Parallax'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

const milestones = [
  {
    year: '2016',
    title: 'A grain warehouse, a single fire',
    text: 'In November, Elias Vestergaard and Ingrid Løw open a fourteen-table restaurant on Havnegade. The room is a former grain warehouse. The kitchen is a fire and a pass. There is no à la carte and no sign above the door.',
  },
  {
    year: '2018',
    title: 'The cellar, beneath the room',
    text: 'We excavate the old grain store beneath the dining room and move the wine there. Ingrid begins buying in small parcels from growers she has visited. The first bottles are laid down for a future list.',
  },
  {
    year: '2020',
    title: 'Hilda, and the long ferment',
    text: 'A sourdough starter is brought upstairs from the test kitchen. It is named Hilda. The bread becomes the first thing every guest eats, and the thing we spend the most time on. The kitchen closes for four months that winter; Hilda is fed every day.',
  },
  {
    year: '2021',
    title: 'Two stars',
    text: 'The Michelin Guide awards Vespera two stars. Elias cooks the same menu that evening. The only change is that the staff meal is served an hour earlier, so everyone can be on the floor when the doors open.',
  },
  {
    year: '2022',
    title: 'A second room, by the river',
    text: 'Vespera Aarhus opens in a former printing works on Åboulevarden: a long marble bar, charcoal hearth and a courtyard. Maja Skov, then a commis in Copenhagen, returns home to lead the kitchen.',
  },
  {
    year: '2023',
    title: 'A Green Star, and the market garden',
    text: 'We receive a Michelin Green Star. A three-year partnership begins with a market garden outside Roskilde, growing the varieties that do not travel well and the roots that take a winter to sweeten.',
  },
  {
    year: '2024',
    title: 'Stockholm, after dark',
    text: 'Our third room opens on Hornsgatan: dark oak, mirrors, a Champagne cellar and a menu that leans further north. It is the first Vespera with a chef’s table for six, and the first without a harbour.',
  },
  {
    year: '2026',
    title: 'Ten winters',
    text: 'The fire has been alive, in one form or another, for a decade. The menu has changed more than forty times. Hilda is still here. We are still setting fourteen tables, and still writing the menu after the deliveries arrive.',
  },
]

const values = [
  {
    number: 'I',
    title: 'Fire',
    text: 'Not a style, a method. Fire asks for attention and gives back flavour that no machine can imitate. We light it at nine and bank it after midnight.',
  },
  {
    number: 'II',
    title: 'Terroir',
    text: 'We buy from people we can visit. The sea, the soil and the season decide the menu. If an ingredient is not at its best, it does not go on the plate.',
  },
  {
    number: 'III',
    title: 'Hospitality',
    text: 'A great evening is made of small things: a warm loaf, a remembered name, a glass poured at the right moment. Service is not a performance. It is a form of care.',
  },
]

export default function StoryPage() {
  usePageMeta(
    'Our story',
    'The story of Vespera: a former grain warehouse on Copenhagen’s harbour, two Michelin stars, three rooms and ten winters of fire-led cooking.',
    { image: '/images/dining-sunlit-1100.webp' },
  )

  return (
    <>
      <PageHero
        eyebrow="Our story · Since 2016"
        title={
          <>
            A room that
            <br />
            <em className="text-gold">remembers.</em>
          </>
        }
        intro="Vespera began with a fire, fourteen tables and a view of the harbour. A decade later, the fire is still lit, the tables are still fourteen, and the view has not changed."
        image="dining-sunlit"
        imageAlt="The Vespera dining room in soft daylight"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Founded', value: 'November 2016' },
          { label: 'Rooms', value: 'Copenhagen · Aarhus · Stockholm' },
          { label: 'Recognition', value: 'Two stars · Green Star' },
        ]}
      />

      <section className="bg-ivory pb-20 pt-16 md:pb-32 md:pt-24">
        <div className="container-editorial">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionNumber number="01" label="The beginning" />
                <h2 className="display mt-6 text-[clamp(2.5rem,4vw,3.8rem)]">Before the restaurant, there was a room.</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-[13px] leading-[1.95] text-ink-muted">
                  The building was built in 1834 to store grain for the harbour. By the time we found it, it had been
                  an office, a print works and a storage room for someone else’s furniture. The windows were
                  painted shut. The floor was carpet. Beneath it, the stone was still there.
                </p>
                <p className="mt-4 text-[13px] leading-[1.95] text-ink-muted">
                  We took the room back to its bones. The first thing we built was the fire. Everything else — the
                  pass, the bar, the fourteen tables — arranged itself around it.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex items-center gap-3 border-t border-ink/12 pt-5">
                  <StarMark className="h-3 w-3 text-gold" />
                  <p className="text-[9px] uppercase tracking-[0.2em] text-ink-muted">Havnegade 41 · 1834</p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8 lg:pl-12">
              <div className="relative">
                <div className="absolute bottom-0 left-0 top-6 w-px bg-ink/15" aria-hidden="true" />
                {milestones.map((milestone, index) => (
                  <Reveal key={milestone.year} delay={index * 0.02}>
                    <article className="group relative grid gap-4 border-b border-ink/10 py-7 pl-8 sm:grid-cols-[90px_1fr] sm:gap-8 sm:pl-12">
                      <span className="absolute left-0 top-[2.35rem] h-1.5 w-1.5 -translate-x-[3px] rounded-full bg-gold" aria-hidden="true" />
                      <p className="font-display text-[1.8rem] leading-none text-ink/80">{milestone.year}</p>
                      <div>
                        <h3 className="font-display text-[1.5rem] leading-tight md:text-[1.75rem]">{milestone.title}</h3>
                        <p className="mt-2 max-w-[580px] text-[12.5px] leading-[1.9] text-ink-muted">{milestone.text}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="relative mx-auto w-full max-w-[520px] lg:col-span-5 lg:mx-0 lg:max-w-none">
              <Parallax className="aspect-[4/5] w-full" strength={18}>
                <Img name="chef-elias" alt="Elias Vestergaard, chef and co-founder" className="h-full w-full" sizes="(max-width: 1024px) 100vw, 38vw" />
              </Parallax>
              <div className="absolute -bottom-6 -right-2 hidden w-[42%] border-[6px] border-[#DDE1D4] sm:block">
                <Img name="wine-glasses" alt="Two glasses from the wine pairing" className="aspect-square w-full" sizes="180px" />
              </div>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <SectionNumber number="02" label="Two people" />
                <h2 className="display mt-6 text-[clamp(2.7rem,4.7vw,4.6rem)]">Elias &amp; Ingrid</h2>
                <p className="mt-6 font-display text-[clamp(1.4rem,2vw,1.8rem)] italic leading-[1.5] text-ink/75">
                  “We wanted a restaurant where the food and the room were not competing. Where the evening was the
                  point.”
                </p>
                <div className="mt-6 space-y-4 text-[13px] leading-[1.9] text-ink-muted">
                  <p>
                    Elias trained in Copenhagen and Burgundy, and came home with a preference for cooking over fire
                    and ingredients that have had a hard life. Ingrid built the cellar from growers she knows, and
                    writes every pairing by hand.
                  </p>
                  <p>
                    They met in a kitchen in 2014. Vespera is the third restaurant they have worked in together, and
                    the first one they own.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-8">
                  <Link to="/team" className="link-quiet">
                    Meet the team
                  </Link>
                  <Link to="/philosophy" className="link-quiet">
                    Our philosophy
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-ivory md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionNumber number="03" label="The building" dark />
                <h2 className="display mt-6 text-[clamp(2.8rem,4.8vw,4.6rem)]">
                  Stone walls,
                  <br />
                  <em className="text-gold">harbour light.</em>
                </h2>
                <p className="mt-6 max-w-md text-[13px] leading-[1.95] text-ivory/65">
                  We worked with Studio Kyst to bring the room back. No downlights, no black tablecloths, no marble
                  that would show every crumb. Oak, wool, stone, and a single pendant low enough to see the filament.
                  The room has aged with us: the oak has darkened, the brass has gone dull.
                </p>
                <p className="mt-4 max-w-md text-[13px] leading-[1.95] text-ivory/65">
                  In 2018 we opened the cellar beneath it. In 2021 we added a small bar for six, where you can eat the
                  full menu without a reservation if you arrive early enough.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <div className="grid grid-cols-2 gap-4">
                  <Img name="stairs" alt="The staircase to the private dining room" className="aspect-[3/4] w-full" sizes="(max-width: 1024px) 45vw, 22vw" />
                  <div className="pt-10">
                    <Img name="pendant" alt="A single pendant light in the salon" className="aspect-[3/4] w-full" sizes="(max-width: 1024px) 45vw, 22vw" />
                  </div>
                </div>
                <p className="mt-4 text-right text-[8px] uppercase tracking-[0.2em] text-ivory/60">
                  The stair, the salon · Studio Kyst, 2019
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-editorial">
          <Reveal className="flex items-center justify-between gap-6 border-b border-ink/12 pb-8">
            <SectionNumber number="04" label="What we believe" />
            <StarMark className="h-4 w-4 text-gold" />
          </Reveal>
          <div className="grid md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="flex h-full flex-col border-b border-ink/12 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                  <span className="font-display text-sm italic text-gold">{value.number}</span>
                  <h3 className="mt-4 font-display text-[2.1rem]">{value.title}</h3>
                  <p className="mt-3 max-w-[300px] text-[12.5px] leading-[1.9] text-ink-muted">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-col justify-between gap-6 bg-cream px-6 py-8 sm:flex-row sm:items-center md:px-10">
              <div>
                <Eyebrow>The next chapter</Eyebrow>
                <p className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)]">Come and sit by the fire.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/reservations" variant="gold">
                  Reserve a table
                </Button>
                <Button to="/menu" variant="outline">
                  See the menu
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
