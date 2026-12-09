import { useEffect, useState } from 'react'
import { Download, Heart, ShoppingBag } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { primaryNav, repository } from '../../data/site'
import { cn } from '../../lib/format'
import { useStore } from '../../context/StoreContext'
import { Brand } from './Brand'
import { MenuOverlay } from './MenuOverlay'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { count, openCart, wishlist } = useStore()
  const location = useLocation()
  const overlay = location.pathname === '/' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setScrolled(window.scrollY > 40)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 ',
          overlay
            ? 'theme-dark border-b border-ivory/10 bg-transparent text-ivory'
            : 'border-b border-ink/10 bg-ivory text-ink',
        )}
      >
        <div className="container-editorial flex h-[76px] items-center justify-between gap-6 md:h-[88px]">
          <Brand light={overlay} className="shrink-0" />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {primaryNav.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'link-line text-[10px] font-semibold uppercase tracking-[0.2em] ',
                    overlay ? 'text-ivory/75 hover:text-ivory' : 'text-ink-muted hover:text-ink',
                    isActive && (overlay ? 'text-ivory' : 'text-ink'),
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <a
              href={repository.download}
              target="_blank"
              rel="noreferrer noopener"
              title="Download the Vespera source code"
              aria-label="Download the Vespera source code from GitHub"
              className={cn(
                'hidden h-9 w-9 items-center justify-center transition-colors sm:flex',
                overlay ? 'text-ivory/70 hover:text-gold' : 'text-ink-muted hover:text-ink',
              )}
            >
              <Download size={16} strokeWidth={1.4} />
            </a>
            <Link
              to="/wishlist"
              aria-label={`Your saved dishes (${wishlist.length})`}
              className={cn(
                'hidden h-9 w-9 items-center justify-center transition-colors sm:flex',
                overlay ? 'text-ivory/65 hover:text-gold' : 'text-ink-muted hover:text-ink',
              )}
            >
              <Heart size={16} strokeWidth={1.4} />
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
              aria-haspopup="dialog"
              className={cn(
                'relative flex h-9 w-9 items-center justify-center transition-colors',
                overlay ? 'text-ivory/75 hover:text-gold' : 'text-ink-muted hover:text-ink',
              )}
            >
              <ShoppingBag size={17} strokeWidth={1.4} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold px-1 text-[8px] font-semibold text-ink">
                  {count}
                </span>
              )}
            </button>

            <Link
              to="/reservations"
              className={cn(
                'hidden items-center gap-2 border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] md:inline-flex',
                overlay
                  ? 'border-ivory/30 text-ivory hover:border-gold hover:bg-gold hover:text-ink'
                  : 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
              )}
            >
              Reserve
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open full menu"
              aria-expanded={open}
              aria-haspopup="dialog"
              className={cn(
                'group ml-1 flex items-center gap-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors',
                overlay ? 'text-ivory/75 hover:text-ivory' : 'text-ink-muted hover:text-ink',
              )}
            >
              <span className="hidden sm:inline">Menu</span>
              <span className="flex flex-col gap-[5px]">
                <span className={cn('block h-px w-5 transition-transform duration-300', overlay ? 'bg-ivory/80' : 'bg-ink/80')} />
                <span className={cn('block h-px w-3 self-end transition-all duration-300 group-hover:w-5', overlay ? 'bg-ivory/80' : 'bg-ink/80')} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
