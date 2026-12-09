import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn } from '../lib/format'
import { faqCategories, faqs } from '../data/faqs'
import { Accordion } from '../components/ui/Accordion'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'

export default function FaqPage() {
  usePageMeta('FAQ', 'Answers to common questions about reservations, dining, orders, private events and accessibility at Vespera.')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return faqs.filter((faq) => {
      if (category !== 'All' && faq.category !== category) return false
      if (!term) return true
      return `${faq.question} ${faq.answer}`.toLowerCase().includes(term)
    })
  }, [category, query])

  const grouped = useMemo(() => {
    const map: Record<string, typeof faqs> = {}
    filtered.forEach((faq) => {
      map[faq.category] = [...(map[faq.category] ?? []), faq]
    })
    return map
  }, [filtered])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          }),
        }}
      />
      <section className="bg-[#DDE1D4] pb-12 pt-28 md:pb-16 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
            <div className="flex items-center gap-3">
              <StarMark className="h-3 w-3 text-gold" />
              <p className="eyebrow text-olive">Help &amp; answers</p>
            </div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Still wondering? Write to us</p>
          </div>
          <div className="grid gap-8 pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="display text-[clamp(3.2rem,7.5vw,7.5rem)] leading-[0.86]">
                Questions,
                <br />
                <em className="text-gold">answered.</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-[12.5px] leading-[1.9] text-ink-muted">
                Everything practical about booking, dining, ordering and private events. If your question is not
                here, a real person will answer it.
              </p>
            </div>
          </div>
          <div className="mt-9 flex items-center border-b border-ink/30 pb-2 md:max-w-xl">
            <Search size={15} strokeWidth={1.3} className="shrink-0 text-ink-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the questions"
              aria-label="Search frequently asked questions"
              className="w-full border-0 bg-transparent px-3 py-2 text-[13px] outline-none placeholder:text-ink-muted"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-ink-muted hover:text-ink"><X size={14} /></button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="sticky top-28">
                <p className="text-[8px] uppercase tracking-[0.2em] text-ink-muted">Browse by topic</p>
                <div className="mt-3 flex flex-row flex-wrap gap-1 lg:flex-col lg:gap-0">
                  {faqCategories.map((entry) => (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setCategory(entry)}
                      aria-pressed={category === entry}
                      className={cn(
                        'border-b border-ink/8 py-2.5 text-left text-[10px] uppercase tracking-[0.14em] transition-colors',
                        category === entry ? 'text-gold' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      {entry}
                      {category === entry && <span className="ml-2">●</span>}
                    </button>
                  ))}
                </div>
                <div className="mt-7 border-t border-ink/12 pt-5">
                  <p className="text-[11px] italic leading-relaxed text-ink-muted">“We would rather answer a question than have you wonder.”</p>
                  <Link to="/contact" className="mt-3 inline-block text-[8px] uppercase tracking-[0.16em] text-olive underline underline-offset-4">Contact us</Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              {filtered.length === 0 ? (
                <div className="border border-dashed border-ink/20 py-20 text-center">
                  <StarMark className="mx-auto h-4 w-4 text-gold" />
                  <p className="mt-4 font-display text-3xl">No answer under that stone.</p>
                  <p className="mt-2 text-[12px] text-ink-muted">Try a different search, or ask us directly.</p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button type="button" onClick={() => { setQuery(''); setCategory('All') }} className="border border-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] hover:bg-ink hover:text-ivory">See all</button>
                    <Button to="/contact" variant="outline">Contact</Button>
                  </div>
                </div>
              ) : (
                Object.entries(grouped).map(([group, entries]) => (
                  <section key={group} className="mb-10">
                    <div className="flex items-center gap-3">
                      <Eyebrow>{group}</Eyebrow>
                      <span className="text-[8px] text-ink/25">{entries.length}</span>
                    </div>
                    <div className="mt-3 border-t border-ink/12">
                      {entries.map((faq) => (
                        <Accordion key={faq.question} question={faq.question}>
                          {faq.answer}
                        </Accordion>
                      ))}
                    </div>
                  </section>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-14 text-ivory md:py-20">
        <div className="container-editorial grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <Eyebrow dark>Still wondering</Eyebrow>
            <h2 className="display mt-3 text-[clamp(2.2rem,3.8vw,3.4rem)]">Ask a person, not a form.</h2>
            <p className="mt-3 max-w-lg text-[12px] leading-relaxed text-ivory/60">
              Call +45 33 12 41 00 between 10:00 and 17:00, Tuesday to Saturday, or write to hello@vespera.dk. We
              answer every message ourselves.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:col-start-9 md:justify-end">
            <Button to="/contact" variant="gold">Contact us</Button>
            <Button to="/reservations" variant="light">Reserve</Button>
          </div>
        </div>
      </section>
    </>
  )
}
