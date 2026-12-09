import { Link, useParams } from 'react-router-dom'
import { useScroll, useSpring, motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Copy, Share2 } from 'lucide-react'
import { SITE_URL, usePageMeta } from '../lib/meta'
import { articles } from '../data/journal'
import { formatDate } from '../lib/format'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { Parallax } from '../components/ui/Parallax'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import NotFoundPage from './NotFoundPage'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = articles.find((entry) => entry.slug === slug)
  const { notify } = useStore()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  usePageMeta(article ? article.title : 'Article not found', article ? article.excerpt : 'This article could not be found.', {
    image: article ? `/images/${article.image}-1100.webp` : undefined,
    type: 'article',
    publishedTime: article?.date,
    noindex: !article,
  })

  if (!article) return <NotFoundPage />

  const related = articles.filter((entry) => entry.slug !== article.slug).slice(0, 3)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      notify('Article link copied to your clipboard.')
    } catch {
      notify('Copy the address from your browser to share this article.', 'info')
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            image: `${SITE_URL}/images/${article.image}-1100.webp`,
            datePublished: article.date,
            author: { '@type': 'Person', name: article.author, jobTitle: article.authorRole },
            publisher: { '@type': 'Organization', name: 'Vespera', url: `${SITE_URL}/` },
            mainEntityOfPage: `${SITE_URL}/journal/${article.slug}`,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/journal` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/journal/${article.slug}` },
            ],
          }),
        }}
      />
      <motion.div className="fixed inset-x-0 top-[76px] z-40 h-[2px] origin-left bg-gold md:top-[88px]" style={{ scaleX: progress }} aria-hidden="true" />

      <article className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <Link to="/journal" className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
              <ArrowLeft size={12} strokeWidth={1.3} /> The Journal
            </Link>
            <button type="button" onClick={copy} className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
              <Share2 size={12} strokeWidth={1.3} /> Share
            </button>
          </div>

          <header className="mx-auto max-w-4xl pt-10 text-center md:pt-14">
            <div className="flex flex-wrap items-center justify-center gap-4 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              <span className="text-gold">{article.category}</span>
              <span>{formatDate(article.date)}</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="display mt-5 text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.95]">{article.title}</h1>
            <p className="mx-auto mt-5 max-w-2xl font-display text-[clamp(1.25rem,2vw,1.65rem)] italic leading-[1.55] text-ink-muted">
              {article.excerpt}
            </p>
            <div className="mt-6 flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
              <StarMark className="h-2.5 w-2.5 text-gold" />
              <span>By {article.author}</span>
              <span>·</span>
              <span>{article.authorRole}</span>
            </div>
          </header>

          <figure className="mt-10 md:mt-14">
            <Parallax className="aspect-[16/9] w-full" strength={20}>
              <Img
                name={article.image}
                alt={article.title}
                className="h-full w-full"
                sizes="100vw"
                priority
              />
            </Parallax>
            <figcaption className="mt-2.5 flex justify-between border-t border-ink/10 pt-2 text-[8px] uppercase tracking-[0.16em] text-ink-muted">
              <span>From the Vespera archive</span>
              <span>{formatDate(article.date)}</span>
            </figcaption>
          </figure>

          <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="sticky top-28">
                <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">In this story</p>
                <ul className="mt-3 space-y-2 border-t border-ink/12 pt-3">
                  {article.content.filter((block) => block.type === 'heading').map((block) => (
                    <li key={block.text} className="text-[10px] leading-relaxed text-ink-muted">{block.text}</li>
                  ))}
                  {!article.content.some((block) => block.type === 'heading') && (
                    <li className="text-[10px] leading-relaxed text-ink-muted">A note from the kitchen</li>
                  )}
                </ul>
                <div className="mt-6 border-t border-ink/12 pt-4">
                  <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Written by</p>
                  <p className="mt-1 font-display text-lg">{article.author}</p>
                  <p className="text-[9px] text-ink-muted">{article.authorRole}</p>
                </div>
                <button type="button" onClick={copy} className="mt-5 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted hover:text-ink">
                  <Copy size={11} strokeWidth={1.3} /> Copy article link
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div>
                {article.content.map((block, index) => {
                  if (block.type === 'paragraph') {
                    return (
                      <p
                        key={index}
                        className={
                          index === 0
                            ? 'mb-6 text-[14px] leading-[2] text-ink/70 first-letter:float-left first-letter:mr-2 first-letter:pt-1 first-letter:font-display first-letter:text-[62px] first-letter:leading-[0.75] first-letter:text-olive'
                            : 'mb-6 text-[14px] leading-[2] text-ink/70'
                        }
                      >
                        {block.text}
                      </p>
                    )
                  }
                  if (block.type === 'heading') {
                    return (
                      <h2 key={index} className="display mb-5 mt-12 text-[clamp(1.9rem,3.2vw,2.8rem)]">
                        {block.text}
                      </h2>
                    )
                  }
                  if (block.type === 'quote') {
                    return (
                      <blockquote key={index} className="my-10 border-l border-gold pl-6 md:pl-8">
                        <p className="font-display text-[clamp(1.7rem,3vw,2.5rem)] italic leading-[1.4] text-ink/80">“{block.text}”</p>
                        {block.attribution && <footer className="mt-3 text-[9px] uppercase tracking-[0.18em] text-ink-muted">— {block.attribution}</footer>}
                      </blockquote>
                    )
                  }
                  if (block.type === 'image') {
                    return (
                      <figure key={index} className="my-9">
                        <Img name={block.image ?? 'bread'} alt={block.caption ?? article.title} className="aspect-[4/3] w-full" sizes="(max-width: 1024px) 100vw, 60vw" />
                        {block.caption && <figcaption className="mt-2 text-[8px] uppercase tracking-[0.16em] text-ink-muted">{block.caption}</figcaption>}
                      </figure>
                    )
                  }
                  return (
                    <ul key={index} className="my-7 space-y-2 border-y border-ink/10 py-5">
                      {block.items?.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[12.5px] leading-relaxed text-ink-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-gold" aria-hidden="true" /> {item}
                        </li>
                      ))}
                    </ul>
                  )
                })}
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-ink/12 pt-6">
                <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">If this stayed with you, share it.</p>
                <div className="flex gap-3">
                  <button type="button" onClick={copy} className="inline-flex items-center gap-2 border border-ink/15 px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-ink hover:text-ink">
                    <Copy size={11} strokeWidth={1.3} /> Copy link
                  </button>
                  <Link to="/journal" className="inline-flex items-center gap-2 border border-ink/15 px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-ink hover:text-ink">
                    More stories <ArrowUpRight size={11} strokeWidth={1.3} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-[#DDE1D4] py-16 md:py-20">
        <div className="container-editorial">
          <div className="flex items-end justify-between gap-4 border-b border-ink/15 pb-5">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 className="display mt-3 text-[clamp(1.9rem,3.4vw,2.9rem)]">From the same issue.</h2>
            </div>
            <Link to="/journal" className="link-quiet text-[9px]">All stories</Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-3">
            {related.map((entry) => (
              <Link key={entry.slug} to={`/journal/${entry.slug}`} className="group block">
                <div className="overflow-hidden">
                  <Img name={entry.image} alt={entry.title} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 100vw, 30vw" imgClassName="transition-transform duration-[1.3s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <p className="mt-2 text-[8px] uppercase tracking-[0.16em] text-gold">{entry.category}</p>
                <h3 className="mt-1 font-display text-[1.2rem] leading-tight group-hover:text-olive">{entry.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
