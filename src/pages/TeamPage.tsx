import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { team } from '../data/team'
import { PageHero } from '../components/site/PageHero'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'

const day = [
  { time: '07:30', title: 'Deliveries & the fire', text: 'The first fish arrives. The fire is brought back from the embers and fed with birch. Bread is shaped.' },
  { time: '10:00', title: 'Prep, in silence', text: 'The kitchen works without music until noon. Stocks are skimmed, vegetables are turned, the menu is written on the pass.' },
  { time: '15:00', title: 'Family meal', text: 'Everyone sits down together. The food is whatever the menu did not use. It is often the best meal of the day.' },
  { time: '16:30', title: 'Tasting the menu', text: 'The kitchen tastes every course, together. Adjustments are made. Service starts in an hour.' },
  { time: '17:30', title: 'Service', text: 'The doors open. The dining room fills. For the next five hours, the only thing that matters is the next plate.' },
  { time: '23:30', title: 'Banking the fire', text: 'The coals are pushed to one side and left to die slowly. Someone checks the starter. Someone locks the door.' },
]

export default function TeamPage() {
  usePageMeta(
    'Chef & culinary team',
    'Meet the people behind Vespera: chef-patron Elias Vestergaard, sommelier Ingrid Løw and the kitchen and floor teams across Copenhagen, Aarhus and Stockholm.',
    { image: '/images/chef-elias-1100.webp' },
  )
  const chef = team[0]
  const rest = team.slice(1)

  return (
    <>
      <PageHero
        eyebrow="The people"
        title={
          <>
            Behind
            <br />
            <em className="text-gold">the pass.</em>
          </>
        }
        intro="Eleven in the kitchen, nineteen on the floor, three rooms. The restaurant is not the dining room or the menu — it is the people who choose to do this work, night after night."
        image="chef-elias"
        imageAlt="Chef Elias Vestergaard in the kitchen"
        tone="ivory"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Kitchen', value: '11 chefs' },
          { label: 'Floor', value: '19 hosts & sommeliers' },
          { label: 'Family meal', value: '15:00, daily' },
        ]}
      />

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="grid gap-12 border-t border-ink/12 pt-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionNumber number="01" label="Chef & co-founder" />
              <p className="mt-8 text-[9px] uppercase tracking-[0.2em] text-gold">Since 2016</p>
              <h2 className="display mt-2 text-[clamp(2.8rem,5vw,4.7rem)]">{chef.name}</h2>
              <p className="eyebrow mt-3 text-olive">{chef.role}</p>
              <div className="mt-8 border-l border-gold/40 pl-5">
                <p className="font-display text-[1.5rem] italic leading-snug text-ink/75">“{chef.quote}”</p>
              </div>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.05}>
                <p className="text-[14px] leading-[1.95] text-ink-muted">{chef.bio}</p>
                <p className="mt-5 text-[13px] leading-[1.95] text-ink-muted">
                  Elias still breaks down every fish that comes through the door, still tastes every sauce before
                  service, and still writes the menu by hand on the pass each morning. He does not give interviews
                  during service. He will talk to you about fermentation for as long as you allow.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/12 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Trained</p>
                    <p className="mt-1 text-[12px]">Copenhagen · Burgundy</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">At Vespera</p>
                    <p className="mt-1 text-[12px]">Since the first service</p>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Weakness</p>
                    <p className="mt-1 text-[12px]">Old knives, new cookbooks</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-20">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6">
              <div>
                <SectionNumber number="02" label="The brigade" />
                <h2 className="display mt-4 text-[clamp(2.6rem,4.4vw,4.2rem)]">The people you will meet.</h2>
              </div>
              <p className="max-w-[280px] text-[11px] leading-relaxed text-ink-muted">
                Some are in the dining room, some never leave the kitchen. All of them shape the evening.
              </p>
            </Reveal>

            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {rest.map((member, index) => (
                <Reveal key={member.name} delay={(index % 2) * 0.08} className={index % 2 === 1 ? 'md:pt-16' : ''}>
                  <article className="group">
                    <div className="relative overflow-hidden">
                      <Img
                        name={member.image}
                        alt={`${member.name}, ${member.role}`}
                        className={index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[5/4]'}
                        sizes="(max-width: 768px) 100vw, 44vw"
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 bg-ivory/90 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.18em] text-ink">
                        {member.since}
                      </span>
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-[1.65rem] leading-tight">{member.name}</h3>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-gold">{member.role}</p>
                      </div>
                      <StarMark className="mt-2 h-3 w-3 shrink-0 text-gold" />
                    </div>
                    <p className="mt-3 max-w-[46ch] text-[12px] leading-[1.85] text-ink-muted">{member.bio}</p>
                    <p className="mt-4 border-l border-ink/15 pl-4 text-[11px] italic leading-relaxed text-ink-muted">
                      “{member.quote}”
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionNumber number="03" label="One day" />
                <h2 className="display mt-6 text-[clamp(2.6rem,4.4vw,4.2rem)]">
                  A day in
                  <br />
                  the kitchen.
                </h2>
                <p className="mt-5 max-w-md text-[13px] leading-[1.9] text-ink-muted">
                  The hours are long and the work is physical. We try to make the day humane: a proper family meal, a
                  quiet hour before service, and two consecutive days off every week.
                </p>
                <div className="mt-8">
                  <Img
                    name="kitchen-plating"
                    alt="The kitchen during prep"
                    className="aspect-[4/3] w-full"
                    sizes="(max-width: 1024px) 100vw, 38vw"
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="border-t border-ink/15">
                {day.map((moment, index) => (
                  <Reveal key={moment.time} delay={index * 0.03}>
                    <div className="grid grid-cols-[64px_1fr] gap-5 border-b border-ink/12 py-5">
                      <p className="font-display text-lg italic text-gold">{moment.time}</p>
                      <div>
                        <h3 className="font-display text-[1.3rem] leading-tight">{moment.title}</h3>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-muted">{moment.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 border-t border-ink/12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>We are hiring</Eyebrow>
                <h2 className="display mt-5 text-[clamp(2.4rem,4.3vw,4rem)]">Come and cook with us.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.05}>
                <p className="text-[13px] leading-[1.9] text-ink-muted">
                  We are always interested in meeting cooks, sommeliers and hosts who care about this kind of work.
                  Experience matters less than curiosity, stamina and a good hand. Write to us with a short note
                  about yourself and a dish you love.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Button href="mailto:work@vespera.dk" variant="solid">
                    work@vespera.dk
                  </Button>
                  <a href="mailto:work@vespera.dk" className="link-quiet self-center">
                    Open positions <ArrowUpRight size={13} strokeWidth={1.2} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
