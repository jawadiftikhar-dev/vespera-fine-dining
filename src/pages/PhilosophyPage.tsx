import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal, ImageReveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

const principles = [
  {
    number: '01',
    title: 'Fire, before everything',
    body:
      'The first thing we built in this room was the fire. It cooks our meat, steams our leeks, dries our seaweed and warms the room before the first guest arrives. Fire is slower and less predictable than a pan. It asks you to pay attention. We think that attention ends up on the plate.',
    image: 'hero-fire',
    caption: 'The open fire, nine years on',
    note: 'We burn birch, beech and oak, each for a different purpose. The ash is saved for the garden.',
  },
  {
    number: '02',
    title: 'A menu written by the weather',
    body:
      'There is no printed à la carte. The kitchen writes the menu after the deliveries arrive: what the sea gave, what the garden has left, what is at its best that week. The winter menu is not a concept. It is a recipe for February. It will be gone by March.',
    image: 'harvest',
    caption: 'The morning harvest, before service',
    note: 'Our market garden grows twelve varieties of root, six of cabbage and a great many things we cannot pronounce.',
  },
  {
    number: '03',
    title: 'The whole animal, the whole vegetable',
    body:
      'We buy whole animals from farms we know and use every part. Bones become sauce; trim becomes staff meal; ash becomes garden. The same is true of vegetables. A cauliflower is roasted, its leaves fried, its stem pickled. Our waste bin is the smallest piece of equipment in the kitchen.',
    image: 'dish-charred',
    caption: 'Charred leek, hazelnut and aged cheese',
    note: 'Since 2023 we have reduced kitchen waste by 62%. The rest is composted at the market garden.',
  },
]

const pantry = [
  { name: 'Sugar kelp', origin: 'Læsø', image: 'oyster-table', note: 'Dried, smoked, ground into salt.' },
  { name: 'Winter roots', origin: 'Roskilde', image: 'harvest', note: 'Left in the ground until the first frost.' },
  { name: 'Oscietra', origin: 'Aquitaine', image: 'oyster-hand', note: 'A small tin, opened at the pass.' },
  { name: 'Rapeseed', origin: 'Lolland', image: 'oil', note: 'Cold-pressed, peppery, never heated.' },
]

const stats = [
  { value: '62%', label: 'Less kitchen waste since 2023' },
  { value: '28', label: 'Growers and day boats' },
  { value: '0', label: 'À la carte menus in the evening' },
]

export default function PhilosophyPage() {
  usePageMeta(
    'Culinary philosophy',
    'Fire, terroir and time: the culinary philosophy behind Vespera’s seasonal menus, whole-animal cooking and zero-waste kitchen.',
    { image: '/images/hero-fire-1100.webp' },
  )

  return (
    <>
      <PageHero
        eyebrow="Culinary philosophy"
        title={
          <>
            Fire. Terroir.
            <br />
            <em className="text-gold">Time.</em>
          </>
        }
        intro="We are not trying to invent a new cuisine. We are trying to cook what is here, at the moment it is best, with as little interference as we can manage."
        tone="ink"
        layout="editorial"
        image="plating-tweezers"
        imageAlt="A final garnish placed at the pass"
        imageAspect="aspect-[3/4]"
        meta={[
          { label: 'Established', value: '2016' },
          { label: 'Michelin', value: 'Two stars · Green Star' },
          { label: 'Menu', value: 'Seasonal, fire-led' },
        ]}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="grid gap-8 border-b border-ink/12 pb-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <Eyebrow>A working manifesto</Eyebrow>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <p className="font-display text-[clamp(1.8rem,3.2vw,2.9rem)] leading-[1.25] text-ink/85">
                  Good cooking is mostly subtraction. The best thing we can do to a scallop is to cook it properly,
                  put it on a warm plate, and get out of the way.
                </p>
                <p className="mt-5 text-[13px] leading-[1.9] text-ink-muted">
                  The rest — the smoke, the ferments, the hours of stock — is in service of that. We do the work so
                  the plate can be simple.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 space-y-20 md:space-y-28">
            {principles.map((principle, index) => (
              <div key={principle.number} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal className={index % 2 === 0 ? 'mx-auto w-full max-w-[560px] lg:col-span-6 lg:mx-0 lg:max-w-none' : 'mx-auto w-full max-w-[560px] lg:order-2 lg:col-span-5 lg:col-start-8 lg:mx-0 lg:max-w-none'}>
                  <div className="relative">
                    <ImageReveal className={index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}>
                      <Img name={principle.image} alt={principle.caption} className="h-full w-full" sizes="(max-width: 1024px) 100vw, 48vw" />
                    </ImageReveal>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">{principle.caption}</p>
                      <StarMark className="h-2.5 w-2.5 shrink-0 text-gold" />
                    </div>
                  </div>
                </Reveal>
                <div className={index % 2 === 0 ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:order-1 lg:col-start-1'}>
                  <Reveal delay={0.08}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-2xl italic text-gold">{principle.number}</span>
                      <span className="h-px w-10 bg-gold/40" aria-hidden="true" />
                    </div>
                    <h2 className="display mt-5 text-[clamp(2.4rem,4.2vw,4.1rem)]">{principle.title}</h2>
                    <p className="mt-6 text-[13px] leading-[1.95] text-ink-muted">{principle.body}</p>
                    <p className="mt-6 border-l border-gold/40 pl-4 text-[11px] italic leading-relaxed text-ink-muted">{principle.note}</p>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionNumber number="04" label="The pantry" />
                <h2 className="display mt-6 text-[clamp(2.6rem,4.5vw,4.2rem)]">
                  A kitchen is only as good as its <em className="text-gold">store cupboard.</em>
                </h2>
                <p className="mt-6 max-w-md text-[13px] leading-[1.9] text-ink-muted">
                  Seaweed dried in August, roots left in the ground until December, a tin of caviar opened on a
                  Tuesday. Nothing here is decorative. Each thing has a season and a use.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-ink/15 pt-6">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[8px] uppercase leading-relaxed tracking-[0.16em] text-ink-muted">{stat.label}</dt>
                      <dd className="mt-2 font-display text-[2rem] leading-none">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-2 gap-4">
                {pantry.map((item, index) => (
                  <Reveal key={item.name} delay={index * 0.05} className={index % 2 === 1 ? 'pt-8' : ''}>
                    <div className="group">
                      <div className="overflow-hidden">
                        <Img
                          name={item.image}
                          alt={item.name}
                          className={index % 3 === 0 ? 'aspect-[4/5]' : 'aspect-square'}
                          imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-105"
                          sizes="(max-width: 1024px) 50vw, 24vw"
                        />
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-3">
                        <p className="font-display text-lg">{item.name}</p>
                        <p className="text-[8px] uppercase tracking-[0.16em] text-gold">{item.origin}</p>
                      </div>
                      <p className="mt-1 text-[10px] leading-relaxed text-ink-muted">{item.note}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-ivory md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow dark>The kitchen</Eyebrow>
                <h2 className="display mt-6 text-[clamp(2.6rem,4.4vw,4.3rem)]">
                  “The best dishes usually come from something we were about to throw away.”
                </h2>
                <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-ivory/60">Maja Skov · head chef, Aarhus</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button to="/menu" variant="gold">
                    See the winter menu
                  </Button>
                  <Button to="/team" variant="light">
                    Meet the kitchen
                  </Button>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.1}>
                <Img
                  name="kitchen-plating"
                  alt="The kitchen team during preparation"
                  className="aspect-[4/3] w-full"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
                <div className="mt-4 flex items-center justify-between text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                  <span>Pre-service · 16:45</span>
                  <span>Havnegade, Copenhagen</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-24">
        <div className="container-editorial flex flex-col items-start justify-between gap-8 border-t border-ink/12 pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-olive">Continue</p>
            <p className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)]">How the philosophy becomes a menu.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button to="/menu" variant="solid">
              Explore the menu
            </Button>
            <Link to="/seasonal" className="link-quiet self-center">
              The winter table <ArrowUpRight size={13} strokeWidth={1.2} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
