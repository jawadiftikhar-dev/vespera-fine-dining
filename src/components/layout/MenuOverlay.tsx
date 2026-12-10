import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { experienceLinks, menuLinks, repository } from '../../data/site'
import { cn } from '../../lib/format'
import { useBodyScrollLock, useDialogFocus } from '../../lib/hooks'
import { Brand } from './Brand'
import { Img } from '../ui/Img'

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useBodyScrollLock(open)
  useDialogFocus(open, containerRef, onClose)

  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={containerRef}
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] overflow-y-auto bg-ink text-ivory"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="container-editorial flex min-h-[100svh] flex-col pb-10 pt-6">
            <div className="flex items-center justify-between">
              <Brand light />
              <button
                type="button"
                onClick={onClose}
                data-autofocus
                className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/70 transition-colors hover:text-ivory"
              >
                <span>Close</span>
                <span className="flex h-10 w-10 items-center justify-center border border-ivory/20 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <X size={16} strokeWidth={1.2} />
                </span>
              </button>
            </div>

            <div className="mt-14 flex-1 md:mt-20">
              <div className="grid gap-16 lg:grid-cols-12">
                <nav className="lg:col-span-7" aria-label="Main menu">
                  <p className="eyebrow mb-8 text-ivory/60">Index · 2026</p>
                  <ul>
                    {menuLinks.map((link, index) => (
                      <motion.li
                        key={link.to}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + index * 0.055, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="border-b border-ivory/10"
                      >
                        <Link
                          to={link.to}
                          className="group flex items-baseline gap-5 py-3.5 md:py-4"
                          aria-current={location.pathname === link.to ? 'page' : undefined}
                        >
                          <span className="w-6 shrink-0 font-sans text-[9px] tracking-[0.18em] text-gold">{link.index}</span>
                          <span className="display text-[clamp(2.1rem,4.4vw,4.4rem)] leading-[1.05] transition-all duration-500 group-hover:translate-x-2 group-hover:text-gold">
                            {link.label}
                          </span>
                          {location.pathname === link.to && <span className="ml-2 h-1.5 w-1.5 bg-gold" aria-hidden="true" />}
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1}
                            className="ml-auto text-ivory/0 transition-all duration-500 group-hover:text-gold"
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-5 lg:pl-10"
                >
                  <div className="relative mb-10 hidden aspect-[4/3] overflow-hidden lg:block">
                    <Img name="dining-sunlit" alt="The dining room at Vespera Copenhagen" className="h-full w-full" sizes="40vw" />
                    <div className="absolute bottom-4 left-4 bg-ink/80 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-ivory/80">
                      The dining room · Havnegade
                    </div>
                  </div>

                  <p className="eyebrow mb-5 text-ivory/60">The restaurant</p>
                  <ul className="mb-10 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {experienceLinks.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className={cn(
                            'link-line text-[13px] text-ivory/65 transition-colors hover:text-ivory',
                            location.pathname === link.to && 'text-gold',
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-6 border-t border-ivory/10 pt-6 text-[11px] leading-relaxed text-ivory/65">
                    <div>
                      <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-ivory/60">Visit</p>
                      Havnegade 41
                      <br />
                      1058 København K
                    </div>
                    <div>
                      <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-ivory/60">Speak to us</p>
                      <a href="tel:+4533124100" className="block transition-colors hover:text-ivory">
                        +45 33 12 41 00
                      </a>
                      <a href="mailto:hello@vespera.dk" className="block transition-colors hover:text-ivory">
                        hello@vespera.dk
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-[9px] uppercase tracking-[0.2em] text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
              <span>Copenhagen · Aarhus · Stockholm</span>
              <div className="flex items-center gap-6">
                <Link to="/wishlist" className="transition-colors hover:text-ivory">
                  Saved
                </Link>
                <Link to="/cart" className="transition-colors hover:text-ivory">
                  Bag
                </Link>
                <Link to="/account" className="transition-colors hover:text-ivory">
                  Account
                </Link>
                <Link to="/free-restaurant-website-template" onClick={onClose} className="transition-colors hover:text-ivory">
                  Free template
                </Link>
                <a href="https://instagram.com" target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-ivory">
                  Instagram
                </a>
                <a href={repository.download} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-ivory">
                  Download source ↗
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
