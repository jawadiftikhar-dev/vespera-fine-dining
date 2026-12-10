import { ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand, experienceLinks, menuLinks, repository } from '../../data/site'
import { Newsletter } from '../site/Newsletter'
import { StarMark } from '../ui/Eyebrow'
import { Brand } from './Brand'

const shopLinks = [
  { label: 'Your bag', to: '/cart' },
  { label: 'Saved dishes', to: '/wishlist' },
  { label: 'Your account', to: '/account' },
  { label: 'Track an order', to: '/order-tracking' },
  { label: 'Free website template', to: '/free-restaurant-website-template' },
]

const legalLinks = [
  { label: 'FAQ', to: '/faq' },
  { label: 'Delivery & returns', to: '/delivery-returns' },
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms & conditions', to: '/terms' },
  { label: 'Contact', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="cv-auto relative overflow-hidden bg-ink text-ivory">
      <div className="container-editorial pt-16 md:pt-24">
        <div className="grid gap-14 border-b border-ivory/12 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <StarMark className="h-3 w-3 text-gold" />
              <p className="eyebrow text-ivory/60">The letter</p>
            </div>
            <h2 className="display mt-6 max-w-xl text-[clamp(2.6rem,4.7vw,4.4rem)]">
              Notes from the kitchen,
              <br />
              <em className="text-gold/90">a few times a year.</em>
            </h2>
            <div className="mt-8 max-w-md">
              <Newsletter dark id="footer-newsletter" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-16">
            <p className="eyebrow text-ivory/60">Reservations</p>
            <p className="mt-5 font-display text-[clamp(2rem,3vw,2.9rem)] leading-tight">
              Shall we set
              <br />
              the table?
            </p>
            <Link
              to="/reservations"
              className="group mt-8 inline-flex items-center gap-4 border-b border-ivory/30 pb-3 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors hover:border-gold hover:text-gold"
            >
              Reserve a table
              <ArrowUpRight size={15} strokeWidth={1.2} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <div className="mt-10 space-y-1 text-[12px] leading-relaxed text-ivory/65">
              <a href={`mailto:${brand.email}`} className="block py-1 transition-colors hover:text-ivory">
                {brand.email}
              </a>
              <a href="tel:+4533124100" className="block py-1 transition-colors hover:text-ivory">
                {brand.phone}
              </a>
              <p className="pt-2">{brand.address}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Brand light />
            <p className="mt-6 max-w-[220px] text-[11px] leading-relaxed text-ivory/60">
              Two Michelin stars and a Green Star. Cooking over fire on the Copenhagen harbour since 2016.
            </p>
            <div className="mt-6 flex flex-col items-start gap-2">
              <Link
                to="/free-restaurant-website-template"
                className="group inline-flex items-center gap-2 border-b border-ivory/25 pb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Download size={12} strokeWidth={1.4} />
                Download this site
              </Link>
              <a
                href={repository.url}
                target="_blank"
                rel="noreferrer noopener"
                className="max-w-full break-all text-[9px] normal-case tracking-normal text-ivory/60 underline-offset-4 transition-colors hover:text-ivory hover:underline"
              >
                github.com/jawadiftikhar-dev/vespera-fine-dining ↗
              </a>
            </div>
          </div>
          <nav className="lg:col-span-3" aria-label="Explore">
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory/60">Explore</p>
            <ul className="space-y-2.5">
              {menuLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="link-line text-[12px] text-ivory/60 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="lg:col-span-3" aria-label="Visit and shop">
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory/60">Visit &amp; shop</p>
            <ul className="space-y-2.5">
              {[...experienceLinks, ...shopLinks].map((link) => (
                <li key={`${link.to}-${link.label}`}>
                  <Link to={link.to} className="link-line text-[12px] text-ivory/60 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory/60">Elsewhere</p>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="link-line text-[12px] text-ivory/60 hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer noopener" className="link-line text-[12px] text-ivory/60 hover:text-ivory">
                  Instagram ↗
                </a>
              </li>
            </ul>
            <p className="mt-8 text-[9px] uppercase tracking-[0.18em] text-ivory/60">Copenhagen · Aarhus · Stockholm</p>
          </div>
        </div>

        <div className="select-none border-t border-ivory/12 py-10">
          <div className="flex items-end justify-between gap-6">
            <p className="hidden pb-4 text-[9px] uppercase tracking-[0.22em] text-ivory/60 md:block">
              Est. 2016
              <br />
              55°40′N · 12°34′E
            </p>
            <span className="display flex-1 whitespace-nowrap text-center text-[clamp(3.7rem,14.6vw,14rem)] leading-[0.72] tracking-[0.02em] text-ivory/90">
              VESPERA
            </span>
            <StarMark className="mb-6 hidden h-5 w-5 shrink-0 text-gold md:block" />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/10 py-6 text-[9px] uppercase tracking-[0.16em] text-ivory/60">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span>© 2026 Vespera · Concept project</span>
            <span className="normal-case tracking-normal text-ivory/60">A fictional restaurant, made with care.</span>
            <a href="#top" className="transition-colors hover:text-ivory">
              Back to top ↑
            </a>
          </div>
          <div className="flex flex-col gap-2 border-t border-ivory/10 pt-4 normal-case tracking-normal sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span className="text-ivory/60">
              Designed &amp; built by{' '}
              <a
                href={repository.author.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-ivory underline decoration-ivory/30 underline-offset-4 transition-colors hover:decoration-gold"
              >
                {repository.author.name}
              </a>
            </span>
            <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href={repository.author.url} target="_blank" rel="noreferrer noopener" className="text-ivory/60 transition-colors hover:text-ivory">
                jawadiftikhar.com ↗
              </a>
              <a href={repository.url} target="_blank" rel="noreferrer noopener" className="text-ivory/60 transition-colors hover:text-ivory">
                Source on GitHub ↗
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
