import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatDate } from '../lib/format'
import { articles, journalCategories } from '../data/journal'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Newsletter } from '../components/site/Newsletter'

export default function JournalPage() {
  usePageMeta('Journal', 'Notes from the Vespera kitchen, cellar and garden: fire, fermentation, design and the seasons.', {
    image: '/images/bread-1100.webp',
    type: 'article',
  })
  const [category, setCategory] = useState('All')

  const filtered = useMemo(
    () => (category === 'All' ? articles : articles.filter((article) => article.category === category)),
    [category],
  )
  const featured = filtered[0]
  const rest = filtered.slice(1)

  return (
    <>
      <section className="relative overflow-hidden bg-ivory pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <div className="flex items-center gap-3">
              <StarMark className="h-3 w-3 text-gold" />
              <p className="eyebrow text-olive">Issue 08 · Winter 2026</p>
            </div>
            <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Copenhagen · Aarhus · Stockholm</p>
          </div>
          <div className="grid gap-8 pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="display text-[clamp(4rem,10vw,10rem)] leading-[0.82]">
                The Journal
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] italic leading-snug text-ink-muted">
                Notes from the pass, the cellar, the garden and the people who keep the fire.
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-ink-muted">Published a few times a season</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="sticky top-[76px] z-30 -mx-6 flex flex-wrap gap-2 border-y border-ink/10 bg-ivory/95 px-6 py-3 md:top-[88px] md:mx-0 md:px-0">
            {journalCategories.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setCategory(entry)}
                aria-pressed={category === entry}
                className={cn(
                  'border px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  category === entry ? 'border-ink bg-ink text-ivory' : 'border-transparent text-ink-muted hover:border-ink/20 hover:text-ink',
                )}
              >
                {entry}
              </button>
            ))}
            <span className="ml-auto hidden items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-ink-muted sm:flex">
              <StarMark className="h-2 w-2 text-gold" /> {filtered.length} stories
            </span>
          </div>

          {featured ? (
            <>
              <Reveal className="mt-10">
                <Link to={`/journal/${featured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden">
                      <Img
                        name={featured.image}
                        alt={featured.title}
                        className="aspect-[16/11] w-full"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        priority
                        imgClassName="transition-transform duration-[1.5s] ease-silk group-hover:scale-[1.025]"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-5 lg:pl-4">
                    <div className="flex flex-wrap items-center gap-4 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                      <span className="text-gold">{featured.category}</span>
                      <span>{formatDate(featured.date)}</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <h2 className="display mt-4 text-[clamp(2.5rem,4.8vw,4.6rem)] transition-colors group-hover:text-olive">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-lg text-[13px] leading-[1.9] text-ink-muted">{featured.excerpt}</p>
                    <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-ink-muted">By {featured.author}</p>
                    <span className="mt-5 inline-flex items-center gap-3 border-b border-ink/25 pb-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors group-hover:border-gold">
                      Read the story <ArrowRight size={12} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>

              {rest.length > 0 && (
                <div className="mt-16 border-t border-ink/12">
                  {rest.map((article, index) => (
                    <Reveal key={article.slug} delay={index * 0.03}>
                      <Link
                        to={`/journal/${article.slug}`}
                        className="group grid gap-5 border-b border-ink/10 py-7 sm:grid-cols-[180px_1fr_auto] sm:items-center sm:gap-8 md:grid-cols-[240px_1fr_120px]"
                      >
                        <div className="overflow-hidden">
                          <Img name={article.image} alt={article.title} className="aspect-[4/3] w-full" sizes="240px" imgClassName="transition-transform duration-[1.3s] ease-silk group-hover:scale-[1.03]" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-4 text-[8px] uppercase tracking-[0.16em] text-ink-muted">
                            <span className="text-gold">{article.category}</span>
                            <span>{formatDate(article.date)}</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h2 className="display mt-2 text-[clamp(1.6rem,2.8vw,2.4rem)] leading-tight transition-colors group-hover:text-olive">{article.title}</h2>
                          <p className="mt-2 max-w-xl text-[11px] leading-relaxed text-ink-muted">{article.excerpt}</p>
                        </div>
                        <div className="hidden text-right md:block">
                          <p className="text-[8px] uppercase tracking-[0.14em] text-ink-muted">{article.author}</p>
                          <span className="mt-3 inline-flex h-9 w-9 items-center justify-center border border-ink/15 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                            <ArrowRight size={13} strokeWidth={1.2} />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="py-24 text-center">
              <p className="font-display text-3xl">No stories in this chapter yet.</p>
              <button type="button" onClick={() => setCategory('All')} className="link-quiet mt-5">All stories</button>
            </div>
          )}

          <div className="mt-16 grid gap-10 border-t border-ink/12 pt-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Eyebrow>The letter</Eyebrow>
              <h2 className="display mt-3 text-[clamp(2.2rem,3.8vw,3.5rem)]">New stories, a few times a year.</h2>
              <p className="mt-3 max-w-md text-[11.5px] leading-relaxed text-ink-muted">
                A letter from the kitchen: what has changed, what is coming, and one recipe we cannot stop making.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <Newsletter id="journal-newsletter" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
