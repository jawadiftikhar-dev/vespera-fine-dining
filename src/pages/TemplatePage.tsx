import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy, Download, Mail, MessageCircle, MonitorUp } from 'lucide-react'
import { usePageMeta, SITE_URL } from '../lib/meta'
import { repository } from '../data/site'
import { Eyebrow, SectionNumber, StarMark } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Accordion } from '../components/ui/Accordion'

const included = [
  {
    no: '01',
    title: 'Every page a restaurant needs',
    text: 'Home, story, philosophy, menu and dish details, seasonal menu, team, gallery, journal and articles, contact, FAQ, policies and a designed 404.',
  },
  {
    no: '02',
    title: 'A real reservation flow',
    text: 'Custom calendar, guest selection, availability, validated guest details, confirmation codes, account history and downloadable calendar invitations.',
  },
  {
    no: '03',
    title: 'Commerce, end to end',
    text: 'Pantry and kitchen ordering, product customisation, cart drawer, coupons, delivery and pickup, multi-step checkout and order tracking.',
  },
  {
    no: '04',
    title: 'Accounts that persist',
    text: 'Demo authentication, order history, reservations, saved dishes and profile editing stored safely in the browser via localStorage.',
  },
  {
    no: '05',
    title: 'Editorial, not templated',
    text: 'A considered art direction built around Cormorant Garamond, Manrope, warm ivory, deep ink, muted sage and burnished gold.',
  },
  {
    no: '06',
    title: 'Responsive by construction',
    text: 'Every layout is composed for small screens and large screens, with fluid typography, capped media, responsive images and no horizontal overflow.',
  },
  {
    no: '07',
    title: 'Search-ready',
    text: 'Per-page metadata, canonical URLs, Open Graph, Twitter cards, structured data, sitemap.xml, robots.txt, a web manifest and GitHub Pages deployment.',
  },
  {
    no: '08',
    title: 'Accessible by default',
    text: 'Semantic landmarks, labelled forms, visible focus states, keyboard dialogs, reduced-motion support and WCAG AA colour choices.',
  },
]

const stack = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Framer Motion', 'Lucide', 'GitHub Pages']

const templateFaqs = [
  {
    q: 'Is this really free to download?',
    a: 'Yes. The source code is published under the MIT licence. Download the ZIP or clone the repository, use it for a personal or client project, and change anything you like.',
  },
  {
    q: 'Can I use it for a client restaurant?',
    a: 'Yes. The code is MIT licensed. The photographs are original works created by Jawad Iftikhar for this project and are not included in the MIT licence; replace them with your own restaurant photography for a commercial launch. Full asset terms are in ASSET-LICENSES.md.',
  },
  {
    q: 'Does it need a backend?',
    a: 'No. Orders, reservations, accounts, reviews, wishlist and newsletter signups persist in the browser with localStorage. For a live restaurant, connect those flows to your booking, POS or payment provider.',
  },
  {
    q: 'Can you customise it for my restaurant?',
    a: 'Yes. I design and build bespoke restaurant websites with reservations, ordering, payments, CMS, multilingual content and whatever else the project needs. Start with the contact links below.',
  },
]

export default function TemplatePage() {
  usePageMeta(
    'Free Restaurant Website Template — React, TypeScript & Tailwind',
    'Download Vespera, a free open-source restaurant website template built with React, TypeScript, Tailwind CSS and Framer Motion. Full source, live demo, SEO, accessibility and customisation by Jawad Iftikhar.',
    { image: '/images/dining-sunlit-1100.webp' },
  )
  const [copied, setCopied] = useState(false)

  const command = `git clone ${repository.url}.git
cd ${repository.name}
npm install
npm run dev`

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareSourceCode',
            name: 'Vespera — Free Restaurant Website Template',
            description:
              'A free, open-source luxury restaurant website template built with React, TypeScript, Tailwind CSS and Framer Motion.',
            codeRepository: repository.url,
            url: `${SITE_URL}/free-restaurant-website-template`,
            programmingLanguage: ['TypeScript', 'React'],
            runtimePlatform: 'Web',
            license: 'https://opensource.org/licenses/MIT',
            author: {
              '@type': 'Person',
              name: repository.author.name,
              url: repository.author.url,
              email: 'hello@jawadiftikhar.com',
            },
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: templateFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />

      <section className="relative overflow-hidden bg-ivory pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              <Link to="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink/70">Free restaurant website template</span>
            </div>
            <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
              <span className="h-1 w-1 bg-gold" aria-hidden="true" />
              Open source · MIT
            </div>
          </div>

          <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>For restaurants · for developers</Eyebrow>
                <h1 className="display mt-5 text-[clamp(3.3rem,7.2vw,7.4rem)] leading-[0.86]">
                  A free restaurant
                  <br />
                  website <em className="text-gold">template.</em>
                </h1>
                <p className="mt-7 max-w-xl text-[14px] leading-[1.95] text-ink-muted">
                  Vespera is a complete, art-directed restaurant website built with React and TypeScript. Download the
                  whole thing, make it yours, or work with me to turn it into a bespoke experience for your restaurant.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href={repository.download} variant="gold" size="lg">
                    <Download size={15} strokeWidth={1.4} />
                    Download the source
                  </Button>
                  <Button href={repository.url} variant="outline">
                    View on GitHub
                  </Button>
                  <a href="#hire" className="link-line text-[9px] font-semibold uppercase tracking-[0.2em] text-olive">
                    Hire the designer
                  </a>
                </div>
                <div className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-t border-ink/12 pt-5">
                  {[
                    { value: 'MIT', label: 'Code licence' },
                    { value: 'React', label: 'TypeScript' },
                    { value: '0', label: 'Backend required' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-2xl">{stat.value}</p>
                      <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-ink-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.1}>
                <div className="border border-ink/12 bg-ink text-ivory">
                  <div className="flex items-center justify-between border-b border-ivory/12 px-6 py-4">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-ivory/60">Release 1.0</p>
                    <StarMark className="h-3 w-3 text-gold" />
                  </div>
                  <div className="p-6 md:p-7">
                    <p className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05]">
                      The whole table,
                      <br />
                      <em className="text-gold">in one repo.</em>
                    </p>
                    <dl className="mt-6 space-y-3 border-t border-ivory/15 pt-5 text-[10px]">
                      {[
                        ['Stack', 'React + TypeScript'],
                        ['Styling', 'Tailwind CSS'],
                        ['Hosting', 'GitHub Pages'],
                        ['Licence', 'MIT'],
                      ].map(([key, value]) => (
                        <div key={key} className="flex justify-between gap-4">
                          <dt className="text-ivory/60">{key}</dt>
                          <dd className="text-right text-ivory/85">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <a
                      href={repository.download}
                      className="mt-6 flex w-full items-center justify-center gap-2 border border-gold bg-gold px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ivory"
                    >
                      <Download size={13} strokeWidth={1.5} /> Download ZIP
                    </a>
                    <a
                      href={repository.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-2 flex w-full items-center justify-center gap-2 border border-ivory/25 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory/75 transition-colors hover:border-ivory hover:text-ivory"
                    >
                      Repository <ArrowUpRight size={12} strokeWidth={1.4} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-editorial">
          <Reveal>
            <div className="relative overflow-hidden border-y border-ink/12">
              <Img
                name="dining-sunlit"
                alt="The Vespera restaurant website template, showing the dining room"
                className="aspect-[16/8] w-full"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-ink/10" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 flex flex-wrap items-center gap-4 bg-ivory/95 px-4 py-3">
                <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Live preview · Vespera</p>
                <a
                  href={repository.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-olive hover:text-ink"
                >
                  Open the live site <ArrowUpRight size={11} strokeWidth={1.4} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionNumber number="01" label="What you get" />
              <h2 className="display mt-5 text-[clamp(2.5rem,4.4vw,4.1rem)]">
                Everything is already
                <br />
                <em className="text-gold">considered.</em>
              </h2>
              <p className="mt-5 max-w-md text-[12.5px] leading-[1.9] text-ink-muted">
                This is not a starter shell. It is a finished restaurant experience: the content, interactions,
                responsive layouts, metadata and polish are all in the repository.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              {included.map((item) => (
                <Reveal key={item.no} y={12}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-ink/15 py-5 first:pt-0">
                    <span className="font-display text-sm italic text-gold">{item.no}</span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-tight">{item.title}</h3>
                      <p className="mt-1.5 max-w-[520px] text-[11px] leading-relaxed text-ink-muted">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-6">
              <span className="text-[8px] uppercase tracking-[0.2em] text-ink-muted">Built with</span>
              {stack.map((tech) => (
                <span key={tech} className="text-[10px] uppercase tracking-[0.14em] text-ink/70">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionNumber number="02" label="Start with the code" />
            <h2 className="display mt-5 text-[clamp(2.5rem,4.2vw,3.9rem)]">
              Clone it. Change it.
              <br />
              <em className="text-gold">Make it yours.</em>
            </h2>
            <p className="mt-5 max-w-md text-[12.5px] leading-[1.9] text-ink-muted">
              Node 20+ is recommended. The source is yours to use under the MIT licence. If you need a bespoke
              restaurant experience instead of a template, the next section is for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button href={repository.download} variant="solid">
                Download the ZIP
              </Button>
              <Button href={repository.url} variant="outline">
                Read the repository
              </Button>
            </div>
            <p className="mt-5 text-[9px] leading-relaxed text-ink-muted">
              Code: MIT · Photography: © Jawad Iftikhar · Vespera brand and copy: fictional.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7">
            <div className="min-w-0 border border-ink/15 bg-cream">
              <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
                <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Terminal</p>
                <button
                  type="button"
                  onClick={copyCommand}
                  className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
                >
                  {copied ? <Check size={11} strokeWidth={1.6} /> : <Copy size={11} strokeWidth={1.4} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="overflow-x-auto p-5 text-[11px] leading-[2] text-ink/75 md:p-6">
                <code>{command}</code>
              </pre>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-ink/12 pt-3">
              <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Then open localhost:5173</p>
              <a href={repository.live} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-olive hover:text-ink">
                Live demo <ArrowUpRight size={11} strokeWidth={1.4} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="hire" className="scroll-mt-24 bg-ink py-20 text-ivory md:py-28">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow dark>Freelance design & development</Eyebrow>
                <h2 className="display mt-5 text-[clamp(3rem,5.8vw,5.6rem)] leading-[0.92]">
                  Want this
                  <br />
                  <em className="text-gold">made for you?</em>
                </h2>
                <p className="mt-6 max-w-xl text-[13px] leading-[1.9] text-ivory/65">
                  I am Jawad Iftikhar, a frontend developer and UI/UX designer. I build considered websites for
                  restaurants, small brands and people who care how the details feel. Use this template yourself, or
                  bring me in for the bespoke version: your photography, your story, your reservations and your
                  integrations.
                </p>
                <p className="mt-4 max-w-xl text-[12px] leading-[1.9] text-ivory/60">
                  Available for custom websites, full integrations, CMS and ordering systems, redesigns, performance
                  and accessibility work.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.1}>
                <div className="border border-ivory/15">
                  <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-4">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-ivory/60">Start a conversation</p>
                    <StarMark className="h-3 w-3 text-gold" />
                  </div>
                  <div className="divide-y divide-ivory/12">
                    {[
                      { icon: MonitorUp, label: 'Website & contact', href: `${repository.author.url}#contact`, text: 'jawadiftikhar.com' },
                      { icon: Mail, label: 'Email', href: 'mailto:hello@jawadiftikhar.com', text: 'hello@jawadiftikhar.com' },
                      { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/923076987496', text: '+92 307 698 7496' },
                    ].map((contact) => (
                      <a
                        key={contact.label}
                        href={contact.href}
                        target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={contact.href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
                        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-ivory/[0.04]"
                      >
                        <contact.icon size={15} strokeWidth={1.3} className="shrink-0 text-gold" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[8px] uppercase tracking-[0.16em] text-ivory/50">{contact.label}</span>
                          <span className="mt-0.5 block truncate text-[11px] text-ivory/75">{contact.text}</span>
                        </span>
                        <ArrowUpRight size={13} strokeWidth={1.3} className="shrink-0 text-ivory/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                      </a>
                    ))}
                  </div>
                </div>
                <a
                  href={`${repository.author.url}/projects`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 flex items-center justify-between border border-ivory/15 px-5 py-4 text-[9px] uppercase tracking-[0.18em] text-ivory/65 transition-colors hover:border-gold hover:text-gold"
                >
                  See all my projects <ArrowUpRight size={13} strokeWidth={1.4} />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionNumber number="03" label="Before you download" />
            <h2 className="display mt-5 text-[clamp(2.3rem,3.8vw,3.4rem)]">A few honest answers.</h2>
            <p className="mt-4 text-[11px] leading-relaxed text-ink-muted">
              The template is free. The craft is yours to keep, and the door is open if you would like a custom build.
            </p>
            <a href={`${repository.author.url}#contact`} target="_blank" rel="noreferrer noopener" className="link-quiet mt-6 text-[9px]">
              Ask a question
            </a>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {templateFaqs.map((faq, index) => (
              <Accordion key={faq.q} question={faq.q} number={String(index + 1).padStart(2, '0')}>
                {faq.a}
              </Accordion>
            ))}
            <div className="mt-7 flex flex-wrap gap-4">
              <Button href={repository.download} variant="solid">
                Download the source
              </Button>
              <Button href={repository.live} variant="outline">
                Visit the live demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
