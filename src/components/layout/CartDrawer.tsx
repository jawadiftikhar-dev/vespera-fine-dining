import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { cn, formatPrice } from '../../lib/format'
import { useBodyScrollLock, useDialogFocus } from '../../lib/hooks'
import { Img } from '../ui/Img'
import { QuantityStepper } from '../ui/QuantityStepper'

export function CartDrawer() {
  const { cart, count, subtotal, cartOpen, closeCart, updateQty, removeLine } = useStore()
  const panelRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const remaining = Math.max(0, 750 - subtotal)
  const progress = Math.min(100, (subtotal / 750) * 100)

  useBodyScrollLock(cartOpen)
  useDialogFocus(cartOpen, panelRef, closeCart)

  useEffect(() => {
    closeCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Your bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-ink/55"
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            ref={panelRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full flex-col bg-ivory sm:max-w-[460px]"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <div>
                <p className="eyebrow text-olive">The table, at home</p>
                <h2 className="mt-1 font-display text-2xl">
                  Your bag <span className="text-sm italic text-ink-muted">({count})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                data-autofocus
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
              >
                <X size={16} strokeWidth={1.3} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/10">
                  <span className="font-display text-2xl italic text-gold">V</span>
                </span>
                <h3 className="mt-6 font-display text-3xl">Nothing here yet</h3>
                <p className="mt-3 max-w-[260px] text-[12px] leading-relaxed text-ink-muted">
                  A loaf, a bottle, a jar of winter preserves. The pantry is open.
                </p>
                <Link
                  to="/order"
                  onClick={closeCart}
                  className="mt-8 border border-ink bg-ink px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
                >
                  Explore the pantry
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  {cart.map((line) => (
                    <div key={line.key} className="flex gap-4 border-b border-ink/10 py-5">
                      <Link to={`/order/${line.slug}`} onClick={closeCart} className="w-20 shrink-0">
                        <Img name={line.image} alt={line.name} className="aspect-[3/4] w-full" sizes="80px" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            to={`/order/${line.slug}`}
                            onClick={closeCart}
                            className="font-display text-lg leading-tight hover:text-olive"
                          >
                            {line.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeLine(line.key)}
                            aria-label={`Remove ${line.name}`}
                            className="mt-1 text-ink-muted transition-colors hover:text-ink"
                          >
                            <X size={13} strokeWidth={1.4} />
                          </button>
                        </div>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                          {[...line.selections.map((s) => s.choiceLabel), ...line.addons.map((a) => a.label)].join(' · ')}
                        </p>
                        {line.note && <p className="mt-1 text-[10px] italic text-ink-muted">“{line.note}”</p>}
                        <div className="mt-3 flex items-center justify-between gap-4">
                          <QuantityStepper value={line.qty} onChange={(qty) => updateQty(line.key, qty)} compact />
                          <span className="text-[12px] font-medium tabular-nums text-ink/70">{formatPrice(line.unitPrice * line.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="py-6">
                    <p className="text-[11px] italic text-ink-muted">
                      All orders are prepared by hand. Bread is baked on the morning of collection.
                    </p>
                  </div>
                </div>

                <div className="border-t border-ink/10 px-6 pb-6 pt-5">
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      <span>{remaining > 0 ? `${formatPrice(remaining)} to free delivery` : 'Delivery is on us'}</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="mt-2 h-1 w-full bg-ink/10">
                      <div className="h-1 bg-gold transition-all duration-700" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">Subtotal</span>
                    <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="mt-4 grid gap-2">
                    <Link
                      to="/checkout"
                      onClick={closeCart}
                      className={cn(
                        'flex w-full items-center justify-center border border-ink bg-ink px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-olive',
                      )}
                    >
                      Continue to checkout
                    </Link>
                    <Link
                      to="/cart"
                      onClick={closeCart}
                      className="flex w-full items-center justify-center border border-ink/20 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-ink"
                    >
                      View the bag
                    </Link>
                  </div>
                  <p className="mt-4 text-center text-[9px] uppercase tracking-[0.16em] text-ink-muted">
                    Secure checkout · Copenhagen · Aarhus · Stockholm
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
