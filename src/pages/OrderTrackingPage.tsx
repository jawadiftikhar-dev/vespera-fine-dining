import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Clock, Download, MapPin, Phone, RefreshCw, Search, Star } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatDate, formatPrice } from '../lib/format'
import { orderStatusSteps, statusIndex } from '../lib/commerce'
import { locations } from '../data/locations'
import { useStore } from '../context/StoreContext'
import type { Order } from '../types'
import { Img } from '../components/ui/Img'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'

function orderStatusLabel(order: Order) {
  return orderStatusSteps[statusIndex(order.status)].label
}

export default function OrderTrackingPage() {
  usePageMeta('Order tracking', 'Follow your Vespera order from the kitchen to collection or delivery.', { noindex: true })
  const { id } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { findOrder, orders, addToCart, notify } = useStore()
  const [query, setQuery] = useState('')
  const [lookupError, setLookupError] = useState('')
  const order = id ? findOrder(id) : undefined
  const justPlaced = params.get('placed') === '1'

  const submitLookup = (event: FormEvent) => {
    event.preventDefault()
    if (!query.trim()) {
      setLookupError('Enter the order number from your confirmation.')
      return
    }
    const found = findOrder(query)
    if (!found) {
      setLookupError('We cannot find that order on this device. Please check the number and try again.')
      return
    }
    setLookupError('')
    navigate(`/order-tracking/${found.id}`)
  }

  const downloadReceipt = (entry: Order) => {
    const lines = [
      'VESPERA',
      'Havnegade 41, 1058 København K',
      '',
      `Order: ${entry.id}`,
      `Placed: ${formatDate(entry.createdAt, { hour: '2-digit', minute: '2-digit' })}`,
      `${entry.fulfilment.method === 'pickup' ? 'Collection' : 'Delivery'}: ${entry.fulfilment.date} at ${entry.fulfilment.time}`,
      entry.fulfilment.method === 'pickup'
        ? `From: ${locations.find((location) => location.slug === entry.fulfilment.location)?.name ?? 'Vespera'}`
        : `To: ${entry.fulfilment.address}, ${entry.fulfilment.postal} ${entry.fulfilment.city}`,
      '',
      'Items',
      ...entry.items.map((line) => `${line.qty} x ${line.name} — ${formatPrice(line.unitPrice * line.qty)}`),
      '',
      `Subtotal: ${formatPrice(entry.totals.subtotal)}`,
      ...(entry.totals.discount ? [`Discount: -${formatPrice(entry.totals.discount)}`] : []),
      `Delivery: ${entry.totals.delivery ? formatPrice(entry.totals.delivery) : 'Free'}`,
      `Total: ${formatPrice(entry.totals.total)}`,
      '',
      'Thank you for joining us.',
      'This receipt is generated from a demonstration website.',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `vespera-${entry.id}.txt`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
    notify('Your receipt has been downloaded.')
  }

  const reorder = (entry: Order) => {
    entry.items.forEach((line) => addToCart({ ...line, qty: line.qty }))
    notify('Your previous order has been added to the bag.')
  }

  if (!order) {
    return (
      <section className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="container-editorial">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>Order tracking</Eyebrow>
              <h1 className="display mt-5 text-[clamp(3.2rem,6.4vw,6rem)]">
                Where is
                <br />
                <em className="text-gold">your evening?</em>
              </h1>
              <p className="mt-6 max-w-lg text-[13px] leading-[1.9] text-ink-muted">
                Enter the order number from your confirmation email. If you placed your order on this device, it is
                also waiting below.
              </p>
              <form onSubmit={submitLookup} className="mt-8 max-w-md" noValidate>
                <label htmlFor="order-lookup" className="field-label">Order number</label>
                <div className="flex items-center border-b border-ink/25 focus-within:border-gold">
                  <Search size={15} strokeWidth={1.3} className="shrink-0 text-ink-muted" />
                  <input
                    id="order-lookup"
                    value={query}
                    onChange={(event) => { setQuery(event.target.value.toUpperCase()); setLookupError('') }}
                    placeholder="e.g. VSP-2621"
                    className="w-full border-0 bg-transparent px-3 py-3 text-[14px] uppercase tracking-[0.08em] outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-muted"
                    aria-invalid={Boolean(lookupError)}
                    aria-describedby={lookupError ? 'lookup-error' : undefined}
                  />
                  <button type="submit" className="shrink-0 border border-ink bg-ink px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-olive">
                    Find
                  </button>
                </div>
                {lookupError && <p id="lookup-error" className="mt-2 text-[11px] text-[#8a3b2a]" role="alert">{lookupError}</p>}
                {id && !order && !lookupError && (
                  <p className="mt-2 text-[11px] text-[#8a3b2a]" role="alert">
                    Order {id} was not found on this device.
                  </p>
                )}
              </form>

              <div className="mt-10 border-t border-ink/12 pt-6">
                <p className="eyebrow text-olive">Recent orders on this device</p>
                {orders.length === 0 ? (
                  <p className="mt-4 text-[12px] text-ink-muted">There are no orders yet. The pantry is open when you are ready.</p>
                ) : (
                  <div className="mt-3">
                    {orders.slice(0, 3).map((entry) => (
                      <Link key={entry.id} to={`/order-tracking/${entry.id}`} className="group flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 py-4">
                        <div>
                          <p className="font-display text-lg">{entry.id}</p>
                          <p className="text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                            {formatDate(entry.createdAt)} · {orderStatusLabel(entry)}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-[11px] text-ink-muted">{formatPrice(entry.totals.total)}</span>
                          <ArrowRight size={14} strokeWidth={1.2} className="text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="sticky top-28">
                <Img name="service-canapes" alt="Canapés being prepared for service" className="mx-auto aspect-[3/4] w-full max-w-[420px] lg:max-w-none" sizes="(max-width: 1024px) 100vw, 32vw" />
                <div className="mt-4 border-t border-ink/12 pt-4">
                  <p className="font-display text-lg italic leading-snug text-ink-muted">“Everything is packed by hand. If something is not right, call us and we will fix it.”</p>
                  <p className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink-muted">The pantry · Havnegade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const currentStep = statusIndex(order.status)
  const branch = locations.find((entry) => entry.slug === order.fulfilment.location)
  const placedDate = new Date(order.createdAt)
  const isRecent = Date.now() - placedDate.getTime() < 1000 * 60 * 30

  return (
    <section className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/" className="hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/order" className="hover:text-ink">The pantry</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">Order {order.id}</span>
          </div>
          <Link to="/order-tracking" className="text-[9px] uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
            Track another order
          </Link>
        </div>

        {(justPlaced || isRecent) && (
          <div className="mt-7 flex flex-col justify-between gap-4 border border-gold/40 bg-gold/10 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                <Check size={13} strokeWidth={2} />
              </span>
              <div>
                <p className="font-display text-xl">Thank you — your order is with the kitchen.</p>
                <p className="mt-1 text-[11px] text-ink-muted">A confirmation has been saved to this device. No payment was taken.</p>
              </div>
            </div>
            <span className="shrink-0 text-[9px] uppercase tracking-[0.18em] text-olive">Order {order.id}</span>
          </div>
        )}

        <div className="mt-9 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-6">
              <div>
                <Eyebrow>Order tracking</Eyebrow>
                <h1 className="display mt-3 text-[clamp(2.8rem,5vw,4.6rem)]">{order.id}</h1>
                <p className="mt-2 text-[11px] text-ink-muted">
                  Placed {formatDate(order.createdAt, { hour: '2-digit', minute: '2-digit' })} · {order.items.reduce((sum, line) => sum + line.qty, 0)} items
                </p>
              </div>
              <span className={cn('border px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.18em]', order.status === 'completed' ? 'border-ink/15 text-ink-muted' : 'border-gold bg-gold/10 text-olive')}>
                {orderStatusLabel(order)}
              </span>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_240px]">
              <ol className="relative border-l border-ink/15 pl-7">
                {orderStatusSteps.map((step, index) => {
                  const complete = index < currentStep || order.status === 'completed'
                  const active = index === currentStep && order.status !== 'completed'
                  return (
                    <li key={step.id} className="relative pb-8 last:pb-0">
                      <span
                        className={cn(
                          'absolute -left-[35px] flex h-3.5 w-3.5 items-center justify-center rounded-full border',
                          complete ? 'border-gold bg-gold text-ink' : active ? 'border-gold bg-ivory' : 'border-ink/20 bg-ivory',
                        )}
                        aria-hidden="true"
                      >
                        {complete && <Check size={7} strokeWidth={2.4} />}
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                      </span>
                      <div className={cn(index <= currentStep ? 'opacity-100' : 'opacity-35')}>
                        <div className="flex items-baseline gap-3">
                          <h2 className="font-display text-xl leading-tight">{step.label}</h2>
                          {active && <span className="text-[8px] uppercase tracking-[0.16em] text-gold">Current</span>}
                        </div>
                        <p className="mt-1 max-w-sm text-[11px] leading-relaxed text-ink-muted">{step.note}</p>
                        {index === 0 && <p className="mt-2 text-[9px] uppercase tracking-[0.14em] text-ink-muted">{formatDate(order.createdAt, { hour: '2-digit', minute: '2-digit' })}</p>}
                        {index === 2 && (
                          <p className="mt-2 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                            Expected {order.fulfilment.method === 'pickup' ? 'for collection' : 'for delivery'} at {order.fulfilment.time}
                          </p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ol>

              <div className="border border-ink/12 bg-cream p-5">
                <div className="flex items-center gap-2">
                  {order.fulfilment.method === 'pickup' ? <MapPin size={14} strokeWidth={1.2} className="text-gold" /> : <Clock size={14} strokeWidth={1.2} className="text-gold" />}
                  <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                    {order.fulfilment.method === 'pickup' ? 'Collection' : 'Delivery'}
                  </p>
                </div>
                <p className="mt-3 font-display text-xl leading-tight">
                  {new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${order.fulfilment.date}T12:00:00`))}
                </p>
                <p className="mt-1 text-[12px] text-ink-muted">{order.fulfilment.time}</p>
                <div className="mt-4 border-t border-ink/10 pt-3 text-[10.5px] leading-relaxed text-ink-muted">
                  {order.fulfilment.method === 'pickup' ? (
                    <>
                      {branch?.name}
                      <br />
                      {branch?.address}
                      <br />
                      {branch?.postal}
                    </>
                  ) : (
                    <>
                      {order.fulfilment.address}
                      <br />
                      {order.fulfilment.postal} {order.fulfilment.city}
                    </>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-ink/10 pt-3">
                  <Phone size={12} strokeWidth={1.3} className="text-gold" />
                  <a href="tel:+4533124100" className="text-[10px] text-ink-muted transition-colors hover:text-ink">+45 33 12 41 00</a>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-ink/12 pt-8">
              <div className="flex items-end justify-between gap-4">
                <h2 className="display text-2xl">In this order</h2>
                <span className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">{order.items.length} lines</span>
              </div>
              <div className="mt-4 divide-y divide-ink/10">
                {order.items.map((line) => (
                  <div key={line.key} className="flex items-center gap-4 py-4">
                    <Link to={`/order/${line.slug}`} className="w-14 shrink-0">
                      <Img name={line.image} alt={line.name} className="aspect-square w-full" sizes="56px" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/order/${line.slug}`} className="font-display text-[1.1rem] leading-tight hover:text-olive">{line.name}</Link>
                      <p className="mt-0.5 truncate text-[9px] uppercase tracking-[0.12em] text-ink-muted">
                        {line.qty} × {formatPrice(line.unitPrice)} · {[...line.selections.map((s) => s.choiceLabel), ...line.addons.map((a) => a.label)].join(' · ') || 'Standard'}
                      </p>
                    </div>
                    <span className="text-[11px] tabular-nums text-ink-muted">{formatPrice(line.unitPrice * line.qty)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => reorder(order)} className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-ivory">
                <RefreshCw size={12} strokeWidth={1.3} /> Order this again
              </button>
              <button type="button" onClick={() => downloadReceipt(order)} className="inline-flex items-center gap-2 border border-ink/20 px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:border-ink hover:text-ink">
                <Download size={12} strokeWidth={1.3} /> Download receipt
              </button>
              <Link to="/account" className="inline-flex items-center gap-2 px-3 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
                Your account <ArrowRight size={12} strokeWidth={1.3} />
              </Link>
            </div>
            {order.notes && (
              <p className="mt-6 border-l border-gold/50 pl-4 text-[11px] italic leading-relaxed text-ink-muted">
                Your note: “{order.notes}”
              </p>
            )}
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="sticky top-28 border border-ink/12 bg-cream p-5">
              <Eyebrow>Summary</Eyebrow>
              <div className="mt-4 space-y-2 text-[11px]">
                <div className="flex justify-between text-ink-muted"><span>Subtotal</span><span>{formatPrice(order.totals.subtotal)}</span></div>
                {order.totals.discount > 0 && (
                  <div className="flex justify-between text-olive"><span>{order.couponCode ?? 'Discount'}</span><span>− {formatPrice(order.totals.discount)}</span></div>
                )}
                <div className="flex justify-between text-ink-muted"><span>{order.fulfilment.method === 'pickup' ? 'Collection' : 'Delivery'}</span><span>{order.totals.delivery ? formatPrice(order.totals.delivery) : 'Free'}</span></div>
                <div className="flex items-baseline justify-between border-t border-ink/12 pt-3"><span className="text-[10px] uppercase tracking-[0.16em]">Total</span><span className="font-display text-xl">{formatPrice(order.totals.total)}</span></div>
              </div>
              <p className="mt-4 border-t border-ink/10 pt-3 text-[9px] leading-relaxed text-ink-muted">
                Payment was not taken on this demo checkout. Your order is stored on this device only.
              </p>
            </div>
            <div className="mt-6 flex items-start gap-2.5 px-1">
              <Star size={12} className="mt-0.5 shrink-0 fill-gold text-gold" />
              <p className="text-[9px] leading-relaxed text-ink-muted">
                Thank you for ordering from the pantry. Every jar, loaf and bottle supports the kitchen.
              </p>
            </div>
            <Button to="/order" variant="outline" full className="mt-6">
              Back to the pantry
            </Button>
          </aside>
        </div>
      </div>
    </section>
  )
}
