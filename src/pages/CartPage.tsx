import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { formatPrice } from '../lib/format'
import { discountFor, getShopItem } from '../lib/commerce'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { ProductCard } from '../components/commerce/ProductCard'

export default function CartPage() {
  usePageMeta('Your bag', 'Review your Vespera order, apply a coupon and continue to checkout for collection or delivery.', {
    noindex: true,
  })
  const { cart, subtotal, coupon, updateQty, removeLine, applyCoupon, removeCoupon, count } = useStore()
  const [code, setCode] = useState('')
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null)

  const discount = discountFor(coupon, subtotal)
  const estimatedTotal = subtotal - discount
  const remaining = Math.max(0, 750 - subtotal)
  const suggestions = ['sourdough-cultured-butter', 'cold-pressed-rapeseed-oil', 'winter-preserves']
    .map((slug) => getShopItem(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const submitCoupon = (event: FormEvent) => {
    event.preventDefault()
    if (!code.trim()) {
      setFeedback({ ok: false, message: 'Enter a code to apply.' })
      return
    }
    const result = applyCoupon(code)
    setFeedback(result)
    if (result.ok) setCode('')
  }

  if (cart.length === 0) {
    return (
      <>
        <section className="bg-ivory pb-20 pt-32 md:pt-40">
          <div className="container-editorial">
            <div className="grid min-h-[55vh] items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Eyebrow>Your bag</Eyebrow>
                <h1 className="display mt-5 text-[clamp(3.2rem,6.4vw,6rem)]">
                  Nothing
                  <br />
                  <em className="text-gold">on the table.</em>
                </h1>
                <p className="mt-6 max-w-md text-[13px] leading-[1.9] text-ink-muted">
                  Your bag is empty. The pantry is open, and the kitchen has been baking since four this morning.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button to="/order" variant="solid">
                    Explore the pantry
                  </Button>
                  <Button to="/menu" variant="outline">
                    See the menu
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <Img name="bread" alt="Sourdough from the morning bake" className="aspect-[4/5] w-full" sizes="(max-width: 1024px) 100vw, 38vw" />
                <p className="mt-3 text-right text-[9px] uppercase tracking-[0.18em] text-ink-muted">Sourdough · baked at 06:30</p>
              </div>
            </div>

            <div className="mt-16 border-t border-ink/12 pt-10">
              <div className="flex items-end justify-between">
                <div>
                  <Eyebrow>A last thing</Eyebrow>
                  <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">For the table at home.</h2>
                </div>
                <Link to="/order" className="link-quiet hidden sm:inline-flex">All provisions</Link>
              </div>
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {suggestions.map((item, index) => (
                  <ProductCard key={item.slug} item={item} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <section className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/" className="transition-colors hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">Your bag</span>
          </div>
          <Link to="/order" className="text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
            Continue shopping
          </Link>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-ink/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>The table, at home</Eyebrow>
            <h1 className="display mt-3 text-[clamp(2.9rem,5.4vw,5rem)]">
              Your bag <span className="align-middle font-sans text-[12px] uppercase tracking-[0.18em] text-ink-muted">({count})</span>
            </h1>
          </div>
          <p className="max-w-[280px] text-[10.5px] leading-relaxed text-ink-muted">
            Orders are prepared by the kitchen. Fresh bread is baked on the day of collection.
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="border-t border-ink/12">
              {cart.map((line) => (
                <div key={line.key} className="grid grid-cols-[90px_1fr] gap-5 border-b border-ink/10 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <Link to={`/order/${line.slug}`} className="block">
                    <Img name={line.image} alt={line.name} className="aspect-[3/4] w-full" sizes="120px" />
                  </Link>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link to={`/order/${line.slug}`} className="font-display text-[1.4rem] leading-tight transition-colors hover:text-olive">
                          {line.name}
                        </Link>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                          {[...line.selections.map((s) => s.choiceLabel), ...line.addons.map((a) => a.label)].join(' · ')}
                        </p>
                        {line.note && <p className="mt-2 text-[10px] italic text-ink-muted">“{line.note}”</p>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-ink-muted transition-colors hover:bg-ink/5 hover:text-ink"
                      >
                        <X size={15} strokeWidth={1.3} />
                      </button>
                    </div>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-4">
                      <div className="flex items-center gap-4">
                        <QuantityStepper value={line.qty} onChange={(qty) => updateQty(line.key, qty)} compact />
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          className="flex items-center gap-1.5 text-[8px] uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
                        >
                          <Trash2 size={11} strokeWidth={1.3} /> Remove
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-ink-muted">{line.qty} × {formatPrice(line.unitPrice)}</p>
                        <p className="mt-0.5 text-[13px] font-medium tabular-nums">{formatPrice(line.unitPrice * line.qty)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-cream p-5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span>{remaining > 0 ? `${formatPrice(remaining)} away from free delivery` : 'Your delivery is on us'}</span>
                <span className="text-gold">{Math.round(Math.min(100, (subtotal / 750) * 100))}%</span>
              </div>
              <div className="mt-2.5 h-1 w-full bg-ink/10">
                <div className="h-1 bg-gold transition-all duration-700" style={{ width: `${Math.min(100, (subtotal / 750) * 100)}%` }} />
              </div>
              <p className="mt-2 text-[10px] text-ink-muted">Applies to delivery orders within our city zones.</p>
            </div>

            <div className="mt-10">
              <div className="flex items-end justify-between gap-5 border-b border-ink/12 pb-4">
                <div>
                  <Eyebrow>A last thing</Eyebrow>
                  <h2 className="display mt-2 text-[clamp(1.7rem,2.8vw,2.4rem)]">Add something for the table.</h2>
                </div>
                <Link to="/order" className="link-quiet hidden text-[9px] sm:inline-flex">All</Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {suggestions.map((item) => (
                  <Link key={item.slug} to={`/order/${item.slug}`} className="group block">
                    <div className="overflow-hidden">
                      <Img name={item.image} alt={item.name} className="aspect-square w-full" sizes="(max-width: 640px) 33vw, 16vw" imgClassName="transition-transform duration-[1.3s] ease-silk group-hover:scale-105" />
                    </div>
                    <h3 className="mt-2 font-display text-[1rem] leading-tight group-hover:text-olive">{item.name}</h3>
                    <p className="mt-0.5 text-[10px] text-ink-muted">{formatPrice(item.price)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-28 border border-ink/12 bg-cream">
              <div className="border-b border-ink/10 px-6 py-5">
                <h2 className="font-display text-2xl">Order summary</h2>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-ink-muted">{count} {count === 1 ? 'item' : 'items'}</p>
              </div>

              <div className="px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] text-ink-muted">Subtotal</span>
                  <span className="text-[12px] tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                {coupon && (
                  <div className="mt-2 flex items-baseline justify-between text-olive">
                    <span className="flex items-center gap-2 text-[11px]">
                      <StarMark className="h-2 w-2 text-gold" /> {coupon.code}
                    </span>
                    <span className="text-[12px] tabular-nums">− {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[11px] text-ink-muted">Delivery</span>
                  <span className="text-[10px] text-ink-muted">{coupon?.type === 'shipping' ? 'Free' : 'From 45 kr.'}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-ink/12 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">Estimated total</span>
                  <span className="font-display text-2xl">{formatPrice(estimatedTotal)}</span>
                </div>
                <p className="mt-1 text-right text-[8px] uppercase tracking-[0.12em] text-ink-muted">Includes 25% VAT</p>
              </div>

              <div className="border-t border-ink/10 px-6 py-5">
                <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">A coupon</p>
                {coupon ? (
                  <div className="flex items-start justify-between gap-3 border border-gold/40 bg-gold/8 p-3">
                    <div>
                      <p className="text-[10px] font-semibold tracking-wide text-olive">{coupon.code}</p>
                      <p className="mt-0.5 text-[9px] leading-relaxed text-ink-muted">{coupon.description}</p>
                    </div>
                    <button type="button" onClick={() => { removeCoupon(); setFeedback(null) }} aria-label="Remove coupon" className="text-ink-muted hover:text-ink">
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitCoupon} className="flex gap-2" noValidate>
                    <label htmlFor="coupon" className="sr-only">Coupon code</label>
                    <input
                      id="coupon"
                      value={code}
                      onChange={(event) => { setCode(event.target.value.toUpperCase()); setFeedback(null) }}
                      placeholder="Enter code"
                      className="min-w-0 flex-1 border border-ink/20 bg-transparent px-3 py-2.5 text-[11px] uppercase tracking-[0.1em] outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-muted focus:border-gold"
                    />
                    <button type="submit" className="border border-ink bg-ink px-3.5 py-2.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-olive">
                      Apply
                    </button>
                  </form>
                )}
                {feedback && !coupon && (
                  <p className={`mt-2 text-[10px] leading-relaxed ${feedback.ok ? 'text-olive' : 'text-[#8a3b2a]'}`} role={feedback.ok ? 'status' : 'alert'}>
                    {feedback.message}
                  </p>
                )}
                {!coupon && !feedback && <p className="mt-2 text-[9px] text-ink-muted">Try WELCOME10 for your first order.</p>}
              </div>

              <div className="px-6 pb-6">
                <Link
                  to="/checkout"
                  className="flex w-full items-center justify-center gap-3 border border-ink bg-ink px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-olive"
                >
                  Continue to checkout <ArrowRight size={14} strokeWidth={1.3} />
                </Link>
                <div className="mt-3 flex items-center justify-center gap-2 text-[8px] uppercase tracking-[0.14em] text-ink-muted">
                  <ShoppingBag size={11} strokeWidth={1.2} /> Secure checkout · no card details stored
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 px-1">
              <StarMark className="mt-1 h-2.5 w-2.5 shrink-0 text-gold" />
              <p className="text-[10px] leading-relaxed text-ink-muted">
                Need to change your order? Call us on +45 33 12 41 00 between 10:00 and 17:00, Tuesday to Saturday.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
