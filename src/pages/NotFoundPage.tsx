import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { dishes } from '../data/menu'
import { Img } from '../components/ui/Img'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Watermark } from '../components/ui/Watermark'

export default function NotFoundPage() {
  usePageMeta('Page not found', 'This table is not set. Return to Vespera’s home, menu or reservations.', { noindex: true })
  const suggestion = dishes[2]

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink pb-16 pt-32 text-ivory md:pt-40">
      <Watermark
        text="404"
        fill="#F5F1E8"
        className="absolute left-1/2 top-1/2 h-[42vw] w-full -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
      />
      <div className="container-editorial relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow dark>Page not found</Eyebrow>
            <h1 className="display mt-6 text-[clamp(3.6rem,8vw,8rem)] leading-[0.9]">
              This table
              <br />
              <em className="text-gold">isn’t set.</em>
            </h1>
            <p className="mt-6 max-w-md text-[13px] leading-[1.9] text-ivory/65">
              The page you were looking for has moved, been eaten, or never existed. The evening, however, is
              still very much underway.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/" variant="gold">
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft size={13} strokeWidth={1.3} /> Return home
                </span>
              </Button>
              <Button to="/menu" variant="light">
                Explore the menu
              </Button>
              <Button to="/reservations" variant="ghost" className="text-ivory hover:border-ivory/20">
                Reserve
              </Button>
            </div>
            <div className="mt-14 border-t border-ivory/12 pt-5">
              <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/60">Perhaps you were looking for</p>
              <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
                {[
                  { label: 'Journal', to: '/journal' },
                  { label: 'Locations', to: '/locations' },
                  { label: 'The pantry', to: '/order' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <Link key={link.to} to={link.to} className="link-line text-[11px] uppercase tracking-[0.16em] text-ivory/60 hover:text-ivory">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[340px]">
              <Img
                name="dining-reflection"
                alt="An empty table set for the evening"
                className="arch aspect-[3/4] w-full border border-ivory/10"
                sizes="340px"
              />
              <div className="absolute -bottom-4 left-1/2 w-[88%] -translate-x-1/2 border border-ivory/15 bg-ink/95 p-4">
                <div className="flex items-center gap-2">
                  <StarMark className="h-2.5 w-2.5 text-gold" />
                  <p className="text-[8px] uppercase tracking-[0.2em] text-ivory/60">While you are here</p>
                </div>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <Link to={`/menu/${suggestion.slug}`} className="font-display text-lg leading-tight hover:text-gold">
                    {suggestion.name}
                  </Link>
                  <ArrowUpRight size={15} strokeWidth={1.2} className="shrink-0 text-gold" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
