import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, CreditCard, Lock, Store, Truck } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { addDays, cn, dateKey, formatPrice, isPastDate } from '../lib/format'
import { isEmail, isPhone, isPostal, isCardNumber, isExpiry, isCvc } from '../lib/validation'
import { deliveryFor, discountFor, isClosedDay } from '../lib/commerce'
import { locations } from '../data/locations'
import { useStore } from '../context/StoreContext'
import type { FulfilmentMethod } from '../types'
import { Field, TextAreaField, Checkbox } from '../components/ui/Field'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'

const steps = [
  { no: '01', label: 'Fulfilment' },
  { no: '02', label: 'Details' },
  { no: '03', label: 'Payment' },
  { no: '04', label: 'Review' },
]

const pickupTimes = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']
const deliveryTimes = ['12:00 – 13:00', '14:00 – 15:00', '16:00 – 17:00', '18:00 – 19:00']

function nextOpenDate(): string {
  let d = addDays(new Date(), 1)
  while (d.getDay() === 0 || d.getDay() === 1) d = addDays(d, 1)
  return dateKey(d)
}

interface Form {
  method: FulfilmentMethod
  location: string
  date: string
  time: string
  address: string
  postal: string
  city: string
  firstName: string
  lastName: string
  email: string
  phone: string
  note: string
  payment: 'card' | 'collection'
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
  terms: boolean
}

export default function CheckoutPage() {
  usePageMeta('Checkout', 'Complete your Vespera pantry order for collection or delivery.', { noindex: true })
  const navigate = useNavigate()
  const { cart, subtotal, coupon, user, createOrder, clearCart, notify } = useStore()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [form, setForm] = useState<Form>({
    method: 'pickup',
    location: 'copenhagen',
    date: nextOpenDate(),
    time: '12:00',
    address: '',
    postal: '',
    city: '',
    firstName: user?.name.split(' ')[0] ?? '',
    lastName: user?.name.split(' ').slice(1).join(' ') ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    note: '',
    payment: 'card',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    terms: false,
  })

  const update = (patch: Partial<Form>) => {
    setForm((current) => ({ ...current, ...patch }))
    setErrors({})
  }

  const discount = discountFor(coupon, subtotal)
  const delivery = deliveryFor(subtotal, form.method, coupon)
  const total = subtotal - discount + delivery
  const branch = locations.find((entry) => entry.slug === form.location) ?? locations[0]

  const validate = (target: number): boolean => {
    const next: Record<string, string> = {}
    if (target === 0) {
      if (!form.date) next.date = 'Choose a collection or delivery date.'
      else if (isPastDate(new Date(`${form.date}T12:00:00`))) next.date = 'Please choose a date in the future.'
      else if (isClosedDay(form.date)) next.date = 'We are closed on Sundays and Mondays. Please choose another day.'
      if (!form.time) next.time = 'Choose a time.'
      if (form.method === 'delivery') {
        if (!form.address.trim()) next.address = 'Enter a street address.'
        if (!isPostal(form.postal)) next.postal = 'Enter a full postal code.'
        if (!form.city.trim()) next.city = 'Enter a city.'
      }
    }
    if (target === 1) {
      if (!form.firstName.trim()) next.firstName = 'Enter your first name.'
      if (!form.lastName.trim()) next.lastName = 'Enter your last name.'
      if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
      if (!isPhone(form.phone)) next.phone = 'Enter a telephone number so we can reach you.'
    }
    if (target === 2 && form.payment === 'card') {
      if (!form.cardName.trim()) next.cardName = 'Enter the name on the card.'
      if (!isCardNumber(form.cardNumber)) next.cardNumber = 'Enter a 16-digit card number.'
      if (!isExpiry(form.expiry)) next.expiry = 'Use MM/YY and a future date.'
      if (!isCvc(form.cvc)) next.cvc = 'Enter a 3 or 4-digit security code.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const nextStep = () => {
    if (!validate(step)) return
    setStep((current) => Math.min(3, current + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const backStep = () => {
    setStep((current) => Math.max(0, current - 1))
    setErrors({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const placeOrder = (event: FormEvent) => {
    event.preventDefault()
    if (!validate(3)) return
    if (!form.terms) {
      setErrors({ terms: 'Please accept the terms and the cancellation policy.' })
      return
    }
    const order = createOrder({
      fulfilment: {
        method: form.method,
        location: form.location,
        address: form.method === 'delivery' ? form.address : undefined,
        postal: form.method === 'delivery' ? form.postal : undefined,
        city: form.method === 'delivery' ? form.city : undefined,
        date: form.date,
        time: form.time,
      },
      customer: {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      items: cart,
      totals: { subtotal, discount, delivery, total },
      couponCode: coupon?.code,
      notes: form.note.trim() || undefined,
      userEmail: user?.email ?? form.email.trim(),
    })
    clearCart()
    notify('Your order is with the kitchen. Thank you.', 'success')
    navigate(`/order-tracking/${order.id}?placed=1`)
  }

  if (cart.length === 0) {
    return (
      <section className="flex min-h-[75vh] items-center bg-ivory pb-20 pt-32">
        <div className="container-editorial text-center">
          <Eyebrow className="justify-center">Checkout</Eyebrow>
          <h1 className="display mx-auto mt-5 max-w-xl text-[clamp(2.8rem,5.5vw,5rem)]">
            Your bag is empty.
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-[13px] leading-relaxed text-ink-muted">
            There is nothing to check out yet. The pantry is open, and the bread is still warm.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/order" variant="solid">The pantry</Button>
            <Button to="/menu" variant="outline">The menu</Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/" className="hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/cart" className="hover:text-ink">Your bag</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">Checkout</span>
          </div>
          <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-ink-muted">
            <Lock size={11} strokeWidth={1.4} /> Secure, encrypted checkout
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-ink/12 pb-7 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Checkout</Eyebrow>
            <h1 className="display mt-3 text-[clamp(2.7rem,5vw,4.6rem)]">The last details.</h1>
          </div>
          <p className="text-[10px] text-ink-muted">A demo checkout · no payment is taken and no data leaves your browser.</p>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ol className="grid grid-cols-4 gap-2 border-b border-ink/12 pb-5">
              {steps.map((entry, index) => (
                <li key={entry.no}>
                  <button
                    type="button"
                    onClick={() => { if (index < step) { setStep(index); setErrors({}) } }}
                    disabled={index > step}
                    className={cn('group flex w-full flex-col gap-1.5 text-left', index <= step ? 'cursor-pointer' : 'cursor-default')}
                    aria-current={index === step ? 'step' : undefined}
                  >
                    <span className={cn('h-0.5 w-full transition-colors', index <= step ? 'bg-gold' : 'bg-ink/12')} />
                    <span className={cn('flex items-center gap-2 pt-1 text-[8px] uppercase tracking-[0.18em]', index === step ? 'text-ink' : index < step ? 'text-olive' : 'text-ink-muted')}>
                      <span className="font-display text-[10px] italic">{entry.no}</span>
                      <span className="hidden sm:inline">{entry.label}</span>
                      {index < step && <Check size={9} />}
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9"
              >
                {step === 0 && (
                  <div>
                    <h2 className="display text-[2.2rem]">How would you like it?</h2>
                    <p className="mt-2 text-[12px] text-ink-muted">Collection from the restaurant, or delivery within the city.</p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        { id: 'pickup' as FulfilmentMethod, title: 'Collect', note: 'From any Vespera room. No charge.', icon: Store },
                        { id: 'delivery' as FulfilmentMethod, title: 'Delivery', note: '45 kr. Free over 750 kr.', icon: Truck },
                      ].map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => update({ method: option.id, time: option.id === 'pickup' ? '12:00' : '12:00 – 13:00' })}
                          aria-pressed={form.method === option.id}
                          className={cn('flex items-start gap-4 border p-5 text-left transition-colors', form.method === option.id ? 'border-gold bg-gold/8' : 'border-ink/15 hover:border-ink/35')}
                        >
                          <option.icon size={19} strokeWidth={1.2} className={cn('mt-0.5 shrink-0', form.method === option.id ? 'text-gold' : 'text-ink-muted')} />
                          <span>
                            <span className="flex items-center gap-2 font-display text-xl">
                              {option.title}
                              {form.method === option.id && <Check size={12} className="text-gold" />}
                            </span>
                            <span className="mt-1 block text-[10px] leading-relaxed text-ink-muted">{option.note}</span>
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-8">
                      <label className="field-label">The kitchen</label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {locations.map((location) => (
                          <button
                            key={location.slug}
                            type="button"
                            onClick={() => update({ location: location.slug })}
                            aria-pressed={form.location === location.slug}
                            className={cn('border p-3.5 text-left transition-colors', form.location === location.slug ? 'border-gold bg-gold/8' : 'border-ink/12 hover:border-ink/30')}
                          >
                            <span className="block font-display text-[1.05rem]">{location.city}</span>
                            <span className="mt-1 block text-[9px] leading-relaxed text-ink-muted">{location.address}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <Field
                        label={form.method === 'pickup' ? 'Collection date' : 'Delivery date'}
                        type="date"
                        value={form.date}
                        min={dateKey(new Date())}
                        max={dateKey(addDays(new Date(), 30))}
                        onChange={(event) => update({ date: event.target.value })}
                        error={errors.date}
                        hint="We are closed Sunday and Monday."
                      />
                      <div>
                        <label htmlFor="checkout-time" className="field-label">
                          {form.method === 'pickup' ? 'Collection time' : 'Delivery window'}
                        </label>
                        <select
                          id="checkout-time"
                          value={form.time}
                          onChange={(event) => update({ time: event.target.value })}
                          className="field appearance-none"
                        >
                          {(form.method === 'pickup' ? pickupTimes : deliveryTimes).map((time) => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                        {errors.time && <span className="field-error" role="alert">{errors.time}</span>}
                      </div>
                    </div>

                    {form.method === 'delivery' && (
                      <div className="mt-2 grid gap-5 border-t border-ink/10 pt-6 sm:grid-cols-2">
                        <Field
                          label="Street address"
                          className="sm:col-span-2"
                          value={form.address}
                          onChange={(event) => update({ address: event.target.value })}
                          error={errors.address}
                          autoComplete="street-address"
                          placeholder="Street and number, floor"
                        />
                        <Field
                          label="Postal code"
                          value={form.postal}
                          onChange={(event) => update({ postal: event.target.value })}
                          error={errors.postal}
                          autoComplete="postal-code"
                          placeholder="1058"
                        />
                        <Field
                          label="City"
                          value={form.city}
                          onChange={(event) => update({ city: event.target.value })}
                          error={errors.city}
                          autoComplete="address-level2"
                          placeholder="København K"
                        />
                      </div>
                    )}

                    <div className="mt-6 border-t border-ink/10 pt-6">
                      <TextAreaField
                        label="A note for the kitchen"
                        optional
                        rows={3}
                        value={form.note}
                        maxLength={250}
                        onChange={(event) => update({ note: event.target.value })}
                        placeholder="Allergies, a gift message, or anything we should know."
                        hint={`${form.note.length}/250`}
                      />
                    </div>

                    <p className="mt-5 flex items-start gap-3 bg-cream p-4 text-[10px] leading-relaxed text-ink-muted">
                      <StarMark className="mt-0.5 h-2.5 w-2.5 shrink-0 text-gold" />
                      {form.method === 'pickup'
                        ? `Collection from ${branch.name}, ${branch.address}, ${branch.postal}. We will message you when the order is ready.`
                        : `Delivery is prepared at ${branch.name} and brought to your door within the selected window.`}
                    </p>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="display text-[2.2rem]">Who is the order for?</h2>
                    <p className="mt-2 text-[12px] text-ink-muted">
                      {user ? `You are signed in as ${user.email}. You can change these details for this order.` : 'We ask for these details to confirm the order and to reach you if anything changes.'}
                    </p>
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <Field
                        label="First name"
                        value={form.firstName}
                        onChange={(event) => update({ firstName: event.target.value })}
                        error={errors.firstName}
                        autoComplete="given-name"
                      />
                      <Field
                        label="Last name"
                        value={form.lastName}
                        onChange={(event) => update({ lastName: event.target.value })}
                        error={errors.lastName}
                        autoComplete="family-name"
                      />
                      <Field
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={(event) => update({ email: event.target.value })}
                        error={errors.email}
                        autoComplete="email"
                        hint="Your confirmation and collection details go here."
                      />
                      <Field
                        label="Telephone"
                        type="tel"
                        value={form.phone}
                        onChange={(event) => update({ phone: event.target.value })}
                        error={errors.phone}
                        autoComplete="tel"
                      />
                    </div>
                    <div className="mt-7 border-l border-gold/50 pl-5">
                      <p className="text-[11px] italic leading-relaxed text-ink-muted">
                        “We send one message when the order is ready, and one if we need to ask you something. Nothing
                        else.”
                      </p>
                      <p className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink-muted">Jonas · restaurant director</p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="display text-[2.2rem]">Payment.</h2>
                    <p className="mt-2 text-[12px] text-ink-muted">This is a demonstration checkout. No card is charged and no payment data is stored.</p>
                    <div className="mt-6 space-y-2">
                      {[
                        { id: 'card' as const, label: 'Pay by card', note: 'Visa, Mastercard, Apple Pay — simulated', icon: CreditCard },
                        { id: 'collection' as const, label: 'Pay on collection', note: 'Settle at the host desk when you collect', icon: Store },
                      ].map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => update({ payment: option.id })}
                          aria-pressed={form.payment === option.id}
                          className={cn('flex w-full items-center gap-4 border p-4 text-left transition-colors', form.payment === option.id ? 'border-gold bg-gold/8' : 'border-ink/12 hover:border-ink/30')}
                        >
                          <span className={cn('flex h-4 w-4 items-center justify-center rounded-full border', form.payment === option.id ? 'border-gold bg-gold' : 'border-ink/25')}>
                            {form.payment === option.id && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                          </span>
                          <option.icon size={17} strokeWidth={1.2} className="text-ink-muted" />
                          <span>
                            <span className="block text-[12px] font-medium">{option.label}</span>
                            <span className="mt-0.5 block text-[9px] text-ink-muted">{option.note}</span>
                          </span>
                        </button>
                      ))}
                    </div>

                    {form.payment === 'card' ? (
                      <div className="mt-6 grid gap-5 border-t border-ink/10 pt-6 sm:grid-cols-2">
                        <Field
                          label="Name on card"
                          value={form.cardName}
                          onChange={(event) => update({ cardName: event.target.value })}
                          error={errors.cardName}
                          className="sm:col-span-2"
                          autoComplete="cc-name"
                        />
                        <Field
                          label="Card number"
                          value={form.cardNumber}
                          onChange={(event) => {
                            const digits = event.target.value.replace(/\D/g, '').slice(0, 16)
                            update({ cardNumber: digits.replace(/(\d{4})(?=\d)/g, '$1 ') })
                          }}
                          error={errors.cardNumber}
                          className="sm:col-span-2"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="0000 0000 0000 0000"
                          hint="Demo only — use any 16 digits. Nothing is charged."
                        />
                        <Field
                          label="Expiry"
                          value={form.expiry}
                          onChange={(event) => {
                            const clean = event.target.value.replace(/[^\d]/g, '').slice(0, 4)
                            update({ expiry: clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean })
                          }}
                          error={errors.expiry}
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          placeholder="MM/YY"
                        />
                        <Field
                          label="Security code"
                          value={form.cvc}
                          onChange={(event) => update({ cvc: event.target.value.replace(/\D/g, '').slice(0, 4) })}
                          error={errors.cvc}
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          placeholder="123"
                        />
                      </div>
                    ) : (
                      <p className="mt-6 border border-ink/10 bg-cream p-5 text-[11px] leading-relaxed text-ink-muted">
                        Your order will be reserved now and paid for when you collect. We will hold it for the full
                        collection window.
                      </p>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={placeOrder}>
                    <h2 className="display text-[2.2rem]">One last look.</h2>
                    <p className="mt-2 text-[12px] text-ink-muted">Please check the details before we send the order to the kitchen.</p>

                    <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                      <div className="grid gap-2 py-5 sm:grid-cols-[130px_1fr_auto]">
                        <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Fulfilment</p>
                        <p className="text-[12px] leading-relaxed text-ink-muted">
                          {form.method === 'pickup' ? 'Collection' : 'Delivery'} · {new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${form.date}T12:00:00`))} at {form.time}
                          <br />
                          {form.method === 'pickup' ? `${branch.name}, ${branch.address}, ${branch.postal}` : `${form.address}, ${form.postal} ${form.city}`}
                        </p>
                        <button type="button" onClick={() => setStep(0)} className="self-start text-[9px] uppercase tracking-[0.16em] text-gold hover:text-olive">Edit</button>
                      </div>
                      <div className="grid gap-2 py-5 sm:grid-cols-[130px_1fr_auto]">
                        <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Contact</p>
                        <p className="text-[12px] leading-relaxed text-ink-muted">
                          {form.firstName} {form.lastName}
                          <br />
                          {form.email} · {form.phone}
                        </p>
                        <button type="button" onClick={() => setStep(1)} className="self-start text-[9px] uppercase tracking-[0.16em] text-gold hover:text-olive">Edit</button>
                      </div>
                      <div className="grid gap-2 py-5 sm:grid-cols-[130px_1fr_auto]">
                        <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Payment</p>
                        <p className="text-[12px] leading-relaxed text-ink-muted">
                          {form.payment === 'card' ? `Card ending ${form.cardNumber.slice(-4)}` : 'Pay on collection'}
                        </p>
                        <button type="button" onClick={() => setStep(2)} className="self-start text-[9px] uppercase tracking-[0.16em] text-gold hover:text-olive">Edit</button>
                      </div>
                    </div>

                    <div className="mt-6">
                      <Checkbox
                        label={
                          <span>
                            I agree to the <Link to="/terms" className="underline underline-offset-2 hover:text-ink">terms and conditions</Link> and understand that fresh orders cannot be cancelled within 24 hours.
                          </span>
                        }
                        checked={form.terms}
                        onChange={(event) => update({ terms: event.target.checked })}
                        error={errors.terms}
                      />
                    </div>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button type="button" onClick={backStep} className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                        <ArrowLeft size={13} strokeWidth={1.3} /> Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-3 border border-ink bg-ink px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-olive"
                      >
                        Place order · {formatPrice(total)} <ArrowRight size={14} strokeWidth={1.3} />
                      </button>
                    </div>
                    <p className="mt-3 text-right text-[9px] text-ink-muted">A demo order. No payment will be taken.</p>
                  </form>
                )}
              </motion.div>
            </AnimatePresence>

            {step < 3 && (
              <div className="mt-9 flex items-center justify-between border-t border-ink/12 pt-5">
                {step > 0 ? (
                  <button type="button" onClick={backStep} className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                    <ArrowLeft size={13} strokeWidth={1.3} /> Back
                  </button>
                ) : (
                  <Link to="/cart" className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                    <ArrowLeft size={13} strokeWidth={1.3} /> Back to bag
                  </Link>
                )}
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
                >
                  Continue <ArrowRight size={13} strokeWidth={1.3} />
                </button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="sticky top-28">
              <div className="border border-ink/12 bg-cream">
                <div className="border-b border-ink/10 px-5 py-4">
                  <h2 className="font-display text-xl">Your order</h2>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-ink-muted">{cart.reduce((sum, line) => sum + line.qty, 0)} items</p>
                </div>
                <div className="max-h-[280px] overflow-y-auto px-5">
                  {cart.map((line) => (
                    <div key={line.key} className="flex gap-3 border-b border-ink/8 py-3 last:border-0">
                      <div className="w-12 shrink-0">
                        <Img name={line.image} alt={line.name} className="aspect-square w-full" sizes="48px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[0.95rem] leading-tight">{line.name}</p>
                        <p className="mt-0.5 text-[9px] text-ink-muted">
                          {line.qty} × {formatPrice(line.unitPrice)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] tabular-nums text-ink-muted">{formatPrice(line.unitPrice * line.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 border-t border-ink/10 px-5 py-4 text-[11px]">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-olive">
                      <span>{coupon.code}</span><span>− {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-muted">
                    <span>{form.method === 'pickup' ? 'Collection' : 'Delivery'}</span>
                    <span>{delivery === 0 ? 'Free' : formatPrice(delivery)}</span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-ink/12 pt-3 text-ink">
                    <span className="text-[10px] uppercase tracking-[0.16em]">Total</span>
                    <span className="font-display text-xl">{formatPrice(total)}</span>
                  </div>
                  <p className="text-right text-[8px] uppercase tracking-[0.12em] text-ink-muted">Includes 25% VAT</p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2.5 px-1">
                <StarMark className="mt-0.5 h-2.5 w-2.5 shrink-0 text-gold" />
                <p className="text-[9px] leading-relaxed text-ink-muted">
                  All orders support our kitchen team directly. Fresh items are prepared on the day, so please collect
                  within your chosen window.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
