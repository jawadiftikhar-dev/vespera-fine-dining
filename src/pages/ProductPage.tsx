import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Info, ShoppingBag } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { buildCartLine, defaultSelections, getDish, getShopItem, getProduct, shopItems, unitPriceFor } from '../lib/commerce'
import { cn, formatPrice } from '../lib/format'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { WishlistButton } from '../components/ui/WishlistButton'

export default function ProductPage() {
  const { slug } = useParams()
  const item = slug ? getShopItem(slug) : undefined
  const dish = slug ? getDish(slug) : undefined
  const product = slug ? getProduct(slug) : undefined
  const navigate = useNavigate()
  const { addToCart } = useStore()
  const [selections, setSelections] = useState<Record<string, string[]>>(() => (item ? defaultSelections(item) : {}))
  const [addons, setAddons] = useState<string[]>([])
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  usePageMeta(
    item ? item.name : 'Pantry item',
    item ? `${item.description} Order from the Vespera pantry for collection or delivery.` : 'Vespera pantry item',
    {
      image: item ? `/images/${item.image}-1100.webp` : undefined,
      type: 'product',
      noindex: !item,
    },
  )

  const unitPrice = useMemo(() => (item ? unitPriceFor(item.price, selections, addons, item) : 0), [item, selections, addons])

  useEffect(() => {
    if (!item) return
    setSelections(defaultSelections(item))
    setAddons([])
    setQty(1)
    setNote('')
    setError('')
  }, [item?.slug])

  if (!item) return <Navigate to="/order" replace />

  const related = item.kind === 'dish'
    ? getRelatedDishes(dish?.category)
    : shopItems.filter((entry) => entry.kind === 'provision' && entry.slug !== item.slug).slice(0, 3)

  const setSingle = (groupId: string, choiceId: string) => {
    setSelections((current) => ({ ...current, [groupId]: [choiceId] }))
    setError('')
  }

  const toggleMulti = (groupId: string, choiceId: string, max?: number) => {
    setSelections((current) => {
      const picked = current[groupId] ?? []
      if (picked.includes(choiceId)) {
        return { ...current, [groupId]: picked.filter((entry) => entry !== choiceId) }
      }
      if (max && picked.length >= max) return current
      return { ...current, [groupId]: [...picked, choiceId] }
    })
  }

  const toggleAddon = (id: string) => {
    setAddons((current) => (current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]))
  }

  const onAdd = () => {
    const missing = item.optionGroups.filter((group) => group.required && !(selections[group.id]?.length))
    if (missing.length) {
      setError(`Please choose a ${missing[0].label.toLowerCase()}.`)
      return
    }
    setError('')
    const line = buildCartLine(item, selections, addons, qty, note)
    addToCart(line)
  }

  const buyNow = () => {
    const missing = item.optionGroups.filter((group) => group.required && !(selections[group.id]?.length))
    if (missing.length) {
      setError(`Please choose a ${missing[0].label.toLowerCase()}.`)
      return
    }
    addToCart(buildCartLine(item, selections, addons, qty, note))
    navigate('/checkout')
  }

  return (
    <>
      <section className="bg-ivory pb-16 pt-24 md:pb-24 md:pt-32">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
              <Link to="/order" className="transition-colors hover:text-ink">
                The pantry
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink/70">{item.name}</span>
            </div>
            <Link to="/order" className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink">
              <ArrowLeft size={12} strokeWidth={1.3} /> Back to the pantry
            </Link>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
                  <Img name={item.image} alt={item.name} className="aspect-[4/5] w-full" sizes="(max-width: 1024px) 100vw, 48vw" priority />
                  <div className="absolute left-4 top-4 bg-ivory/92 px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-ink">
                    {item.categoryLabel}
                  </div>
                  <div className="absolute right-4 top-4">
                    <WishlistButton slug={item.slug} name={item.name} />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-ink/10 pt-4 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                  <p>Made by hand · small batches</p>
                  <p className="text-right">Collection or delivery</p>
                </div>
                {dish && (
                  <div className="mt-6 border border-ink/10 p-5">
                    <p className="font-display text-lg">This is a dish from the winter table.</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <Link to={`/menu/${dish.slug}`} className="link-line text-[9px] uppercase tracking-[0.18em] text-olive">
                        Read about the dish
                      </Link>
                      <span className="text-[9px] text-ink-muted">or</span>
                      <Link to="/menu" className="link-line text-[9px] uppercase tracking-[0.18em] text-olive">
                        See the full menu
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-2">
              <div className="flex items-center justify-between">
                <Eyebrow>{item.kind === 'dish' ? 'From the kitchen' : item.categoryLabel}</Eyebrow>
                <div className="flex items-center gap-1">
                  <StarMark className="h-2.5 w-2.5 text-gold" />
                  <span className="text-[8px] uppercase tracking-[0.14em] text-ink-muted">Vespera house</span>
                </div>
              </div>
              <h1 className="display mt-4 text-[clamp(2.6rem,4.8vw,4.6rem)] leading-[0.95]">{item.name}</h1>
              <p className="mt-5 text-[13px] leading-[1.9] text-ink-muted">{item.description}</p>
              <p className="mt-3 text-[13px] leading-[1.9] text-ink-muted">{product?.longDescription ?? dish?.longDescription ?? ''}</p>

              <div className="mt-7 flex items-baseline justify-between border-y border-ink/12 py-4">
                <p className="font-display text-2xl">{formatPrice(unitPrice)}</p>
                <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Includes VAT · per item</p>
              </div>

              {item.optionGroups.map((group) => (
                <fieldset key={group.id} className="mt-6">
                  <legend className="mb-3 flex w-full items-baseline justify-between">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{group.label}</span>
                    {group.required && <span className="text-[8px] uppercase tracking-[0.14em] text-ink-muted">Required</span>}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {group.choices.map((choice) => {
                      const active = (selections[group.id] ?? []).includes(choice.id)
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() => (group.type === 'single' ? setSingle(group.id, choice.id) : toggleMulti(group.id, choice.id, group.max))}
                          aria-pressed={active}
                          className={cn(
                            'flex items-start justify-between gap-3 border p-3.5 text-left transition-colors',
                            active ? 'border-gold bg-gold/8' : 'border-ink/12 hover:border-ink/35',
                          )}
                        >
                          <span className="flex items-start gap-2.5">
                            <span className={cn('mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center border', active ? 'border-gold bg-gold text-ink' : 'border-ink/25')}>
                              {active && <Check size={8} strokeWidth={2} />}
                            </span>
                            <span>
                              <span className="block text-[11px] font-medium">{choice.label}</span>
                              {choice.note && <span className="mt-0.5 block text-[9px] leading-relaxed text-ink-muted">{choice.note}</span>}
                            </span>
                          </span>
                          <span className="shrink-0 text-[9px] tabular-nums text-ink-muted">{choice.delta ? `${choice.delta > 0 ? '+' : ''}${formatPrice(choice.delta)}` : ''}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              ))}

              {item.addons.length > 0 && (
                <fieldset className="mt-6">
                  <legend className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">Add to your order</legend>
                  <div className="space-y-2">
                    {item.addons.map((addon) => {
                      const active = addons.includes(addon.id)
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          aria-pressed={active}
                          className={cn(
                            'flex w-full items-center justify-between gap-4 border px-4 py-3 text-left transition-colors',
                            active ? 'border-gold bg-gold/8' : 'border-ink/12 hover:border-ink/35',
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className={cn('flex h-3.5 w-3.5 items-center justify-center border', active ? 'border-gold bg-gold text-ink' : 'border-ink/25')}>
                              {active && <Check size={8} strokeWidth={2} />}
                            </span>
                            <span className="text-[11px]">{addon.label}</span>
                          </span>
                          <span className="text-[10px] text-ink-muted">+ {formatPrice(addon.price)}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              <div className="mt-6">
                <label htmlFor="order-note" className="field-label">A note for the kitchen <span className="normal-case tracking-normal opacity-60">(optional)</span></label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={note}
                  maxLength={180}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Allergies, gift message, or a request for collection."
                  className="field resize-none text-[12px]"
                />
                <p className="mt-1 text-right text-[9px] text-ink-muted">{note.length}/180</p>
              </div>

              {error && <p className="mt-3 border-l-2 border-[#b46a58] pl-3 text-[11px] text-[#8a3b2a]" role="alert">{error}</p>}

              <div className="mt-6 flex flex-col gap-4 border-t border-ink/12 pt-6 sm:flex-row sm:items-center">
                <QuantityStepper value={qty} onChange={setQty} />
                <Button type="button" variant="gold" onClick={onAdd} className="flex-1">
                  <ShoppingBag size={14} strokeWidth={1.3} />
                  Add to bag · {formatPrice(unitPrice * qty)}
                </Button>
                <button
                  type="button"
                  onClick={buyNow}
                  className="text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  Buy now
                </button>
              </div>

              <div className="mt-6 flex items-start gap-3 bg-cream p-4">
                <Info size={14} strokeWidth={1.2} className="mt-0.5 shrink-0 text-gold" />
                <p className="text-[10px] leading-relaxed text-ink-muted">
                  Collection is free from all three rooms. Delivery is 45 kr. and free over 750 kr. Fresh items are
                  prepared on the day; pantry items last longer. See our{' '}
                  <Link to="/delivery-returns" className="underline underline-offset-2 hover:text-ink">delivery &amp; returns policy</Link>.
                </p>
              </div>

              {item.details.length > 0 && (
                <div className="mt-8 border-t border-ink/12 pt-5">
                  <p className="eyebrow text-olive">Good to know</p>
                  <ul className="mt-3 space-y-1.5">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-[11px] text-ink-muted">
                        <span className="h-1 w-1 bg-gold" aria-hidden="true" /> {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#DDE1D4] py-16 md:py-20">
        <div className="container-editorial">
          <div className="flex items-end justify-between gap-5 border-b border-ink/15 pb-5">
            <div>
              <Eyebrow>Also from the pantry</Eyebrow>
              <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">A few things for the table.</h2>
            </div>
            <Link to="/order" className="link-quiet hidden sm:inline-flex">All items</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((entry) => (
              <Link key={entry.slug} to={`/order/${entry.slug}`} className="group block">
                <div className="overflow-hidden">
                  <Img name={entry.image} alt={entry.name} className="aspect-[4/3] w-full" sizes="(max-width: 640px) 100vw, 30vw" imgClassName="transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.03]" />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.2rem] leading-tight transition-colors group-hover:text-olive">{entry.name}</h3>
                  <span className="shrink-0 text-[10px] text-ink-muted">{formatPrice(entry.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function getRelatedDishes(category?: string) {
  const all = shopItems.filter((entry) => entry.kind === 'dish' && entry.categoryLabel === category).slice(0, 3)
  return all.length ? all : shopItems.filter((entry) => entry.kind === 'dish').slice(0, 3)
}


