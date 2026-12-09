import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { policies } from '../data/policies'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'

export default function PolicyPage({ slug }: { slug: string }) {
  const policy = policies.find((entry) => entry.slug === slug)
  usePageMeta(policy ? policy.title : 'Policy', policy ? policy.intro : 'Vespera policy information.', { noindex: !policy })

  if (!policy) {
    return (
      <section className="flex min-h-[70vh] items-center bg-ivory pt-28">
        <div className="container-editorial text-center">
          <h1 className="display text-5xl">This document is missing.</h1>
          <Button to="/contact" variant="solid" className="mt-6">Contact us</Button>
        </div>
      </section>
    )
  }

  const otherPolicies = policies.filter((entry) => entry.slug !== policy.slug)

  return (
    <>
      <header className="bg-cream pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              <Link to="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink/70">{policy.title}</span>
            </div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Updated {policy.updated}</p>
          </div>
          <div className="grid gap-10 pt-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{policy.eyebrow}</Eyebrow>
              <h1 className="display mt-5 text-[clamp(3rem,6.5vw,6.4rem)] leading-[0.9]">{policy.title}</h1>
            </div>
            <div className="lg:col-span-4 lg:self-end">
              <p className="text-[12.5px] leading-[1.9] text-ink-muted">{policy.intro}</p>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="sticky top-28">
                <div className="flex items-center gap-2">
                  <StarMark className="h-2.5 w-2.5 text-gold" />
                  <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">On this page</p>
                </div>
                <nav className="mt-3 border-t border-ink/12" aria-label="Policy sections">
                  {policy.sections.map((section, index) => (
                    <a key={section.id} href={`#${section.id}`} className="flex items-baseline gap-3 border-b border-ink/8 py-2.5 text-[10px] leading-snug text-ink-muted transition-colors hover:text-ink">
                      <span className="text-[8px] italic text-gold">{String(index + 1).padStart(2, '0')}</span>
                      {section.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 border-t border-ink/12 pt-4">
                  <p className="text-[10px] leading-relaxed text-ink-muted">Questions about this document?</p>
                  <a href="mailto:hello@vespera.dk" className="mt-1 block text-[11px] underline underline-offset-4 hover:text-ink">hello@vespera.dk</a>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              {policy.sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-ink/10 py-8 first:pt-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm italic text-gold">{String(index + 1).padStart(2, '0')}</span>
                    <h2 className="display text-[clamp(1.5rem,2.4vw,2rem)]">{section.title}</h2>
                  </div>
                  <div className="mt-3 space-y-3 pl-0 md:pl-9">
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="text-[12.5px] leading-[1.95] text-ink-muted">{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul className="mt-3 space-y-2">
                        {section.list.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[12px] leading-relaxed text-ink-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-gold" aria-hidden="true" /> {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}

              <div className="mt-10 bg-cream p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <Eyebrow>Other documents</Eyebrow>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {otherPolicies.map((entry) => (
                        <Link key={entry.slug} to={`/${entry.slug}`} className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink">
                          {entry.title} <ArrowUpRight size={11} strokeWidth={1.3} />
                        </Link>
                      ))}
                      <Link to="/faq" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink">
                        FAQ <ArrowUpRight size={11} strokeWidth={1.3} />
                      </Link>
                    </div>
                  </div>
                  <Link to="/contact" className="text-[9px] font-semibold uppercase tracking-[0.16em] text-olive hover:text-ink">Ask us</Link>
                </div>
              </div>
              <p className="mt-6 text-[9px] text-ink-muted">Last updated {policy.updated}. This is a fictional policy for a demonstration website.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
