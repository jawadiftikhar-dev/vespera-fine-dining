import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, LogOut, MapPin, Package, UserRound } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatDate, formatPrice, isPastDate } from '../lib/format'
import { isEmail, isPhone } from '../lib/validation'
import { locations } from '../data/locations'
import { getShopItem } from '../lib/commerce'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { Field } from '../components/ui/Field'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Button } from '../components/ui/Button'

type Tab = 'overview' | 'orders' | 'reservations' | 'profile'

export default function AccountPage() {
  usePageMeta('Your account', 'Sign in to your Vespera account to see orders, reservations and saved dishes.', { noindex: true })
  const { user, signIn, signUp, signOut, orders, reservations, wishlist, cancelReservation, updateProfile, notify } = useStore()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [tab, setTab] = useState<Tab>('overview')
  const [profile, setProfile] = useState({ name: user?.name ?? '', phone: user?.phone ?? '' })
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({})
  const [cancelId, setCancelId] = useState<string | null>(null)

  useEffect(() => {
    if (user) setProfile({ name: user.name, phone: user.phone ?? '' })
  }, [user?.email, user?.name, user?.phone])

  if (!user) {
    const submit = (event: FormEvent) => {
      event.preventDefault()
      const next: Record<string, string> = {}
      if (mode === 'signup' && !form.name.trim()) next.name = 'Tell us your name.'
      if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
      if (form.password.length < 5) next.password = 'Use at least five characters.'
      if (mode === 'signup' && form.password !== form.confirm) next.confirm = 'The passwords do not match.'
      setErrors(next)
      if (Object.keys(next).length) return
      const result = mode === 'signin' ? signIn(form.email, form.password) : signUp(form.name, form.email, form.password)
      if (!result.ok) {
        setErrors({ form: result.message })
        return
      }
      notify(result.message)
      setForm({ name: '', email: '', password: '', confirm: '' })
    }

    const demoLogin = () => {
      const result = signIn('demo@vespera.dk', 'vespera')
      notify(result.ok ? 'Welcome back, Alex. Your table is waiting.' : result.message, result.ok ? 'success' : 'error')
    }

    return (
      <section className="bg-ivory pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="container-editorial">
          <div className="grid min-h-[70vh] items-stretch gap-0 border border-ink/10 lg:grid-cols-2">
            <div className="relative min-h-[320px] overflow-hidden bg-ink">
              <Img name="dining-sunlit" alt="The Vespera dining room" className="absolute inset-0 h-full w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-between p-7 text-ivory md:p-10">
                <div className="flex items-center gap-2">
                  <StarMark className="h-3 w-3 text-gold" />
                  <p className="text-[9px] uppercase tracking-[0.22em] text-ivory/65">The members’ room</p>
                </div>
                <div>
                  <p className="font-display text-[clamp(2rem,3.5vw,3.3rem)] leading-tight">
                    “Your table is kept,
                    <br />
                    your wine remembered.”
                  </p>
                  <p className="mt-4 max-w-xs text-[11px] leading-relaxed text-ivory/65">
                    An account keeps your orders and reservations in one place, and saves the dishes you loved for the
                    next evening.
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-ivory/15 pt-4 text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                    <span>Copenhagen</span><span>·</span><span>Aarhus</span><span>·</span><span>Stockholm</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 md:p-14">
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => { setMode('signin'); setErrors({}) }}
                  className={cn('border-b pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors', mode === 'signin' ? 'border-gold text-ink' : 'border-transparent text-ink-muted hover:text-ink')}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setErrors({}) }}
                  className={cn('border-b pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors', mode === 'signup' ? 'border-gold text-ink' : 'border-transparent text-ink-muted hover:text-ink')}
                >
                  Create an account
                </button>
              </div>

              <h1 className="display mt-6 text-[clamp(2.5rem,4.4vw,4rem)]">
                {mode === 'signin' ? 'Welcome back.' : 'A table of your own.'}
              </h1>
              <p className="mt-3 text-[12px] leading-relaxed text-ink-muted">
                {mode === 'signin'
                  ? 'Sign in to see your orders, reservations and saved dishes.'
                  : 'Create an account to keep your evenings together. It takes a moment.'}
              </p>

              <form onSubmit={submit} className="mt-7 grid gap-5" noValidate>
                {mode === 'signup' && (
                  <Field
                    label="Full name"
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    error={errors.name}
                    autoComplete="name"
                  />
                )}
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  label="Password"
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
                  error={errors.password}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  hint={mode === 'signup' ? 'At least five characters.' : undefined}
                />
                {mode === 'signup' && (
                  <Field
                    label="Repeat password"
                    type="password"
                    value={form.confirm}
                    onChange={(event) => setForm((current) => ({ ...current, confirm: event.target.value }))}
                    error={errors.confirm}
                    autoComplete="new-password"
                  />
                )}
                {errors.form && <p className="border-l-2 border-[#b46a58] pl-3 text-[11px] text-[#8a3b2a]" role="alert">{errors.form}</p>}
                <button
                  type="submit"
                  className="mt-1 flex w-full items-center justify-center gap-3 border border-ink bg-ink px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
                >
                  {mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={13} strokeWidth={1.3} />
                </button>
              </form>

              <div className="mt-6 border-t border-ink/10 pt-5">
                <button type="button" onClick={demoLogin} className="flex w-full items-center justify-between gap-4 text-left">
                  <span>
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-olive">Try the demo account</span>
                    <span className="mt-1 block text-[10px] text-ink-muted">demo@vespera.dk · password: vespera</span>
                  </span>
                  <ArrowRight size={14} strokeWidth={1.2} className="shrink-0 text-ink-muted" />
                </button>
              </div>
              <p className="mt-5 text-[9px] leading-relaxed text-ink-muted">
                This is a demonstration account system. Details are stored in your browser only. Do not use a real
                password.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const userOrders = orders.filter(
    (order) => order.userEmail?.toLowerCase() === user.email.toLowerCase() || order.customer.email.toLowerCase() === user.email.toLowerCase(),
  )
  const userReservations = reservations.filter(
    (reservation) => reservation.userEmail?.toLowerCase() === user.email.toLowerCase() || reservation.email.toLowerCase() === user.email.toLowerCase(),
  )
  const nextReservation = userReservations
    .filter((reservation) => reservation.status === 'confirmed' && !isPastDate(new Date(`${reservation.date}T12:00:00`)))
    .sort((a, b) => a.date.localeCompare(b.date))[0]
  const savedItems = wishlist.map((slug) => getShopItem(slug)).filter((item): item is NonNullable<typeof item> => Boolean(item))
  const activeOrder = userOrders.find((order) => order.status !== 'completed')

  const saveProfile = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!profile.name.trim()) next.name = 'Your name cannot be empty.'
    if (profile.phone && !isPhone(profile.phone)) next.phone = 'Enter a valid telephone number.'
    setProfileErrors(next)
    if (Object.keys(next).length) return
    updateProfile({ name: profile.name.trim(), phone: profile.phone.trim() })
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: `Orders (${userOrders.length})` },
    { id: 'reservations', label: `Reservations (${userReservations.length})` },
    { id: 'profile', label: 'Details' },
  ]

  return (
    <>
      <section className="bg-ink pb-14 pt-28 text-ivory md:pb-20 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ivory/12 pb-8">
            <div>
              <Eyebrow dark>Your account</Eyebrow>
              <h1 className="display mt-4 text-[clamp(3rem,6vw,5.6rem)]">
                Good evening,
                <br />
                <em className="text-gold">{user.name.split(' ')[0]}.</em>
              </h1>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-[0.18em] text-ivory/60">Member since</p>
              <p className="mt-1 font-display text-xl">{formatDate(user.joined)}</p>
              <button type="button" onClick={signOut} className="mt-3 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-ivory/60 transition-colors hover:text-ivory">
                <LogOut size={11} strokeWidth={1.3} /> Sign out
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-6 border-b border-ivory/12 pb-7 sm:grid-cols-4">
            {[
              { value: userOrders.length, label: 'Orders' },
              { value: userReservations.filter((entry) => entry.status === 'confirmed').length, label: 'Reservations' },
              { value: savedItems.length, label: 'Saved dishes' },
              { value: userReservations[0]?.occasion ?? 'Just dinner', label: 'Last occasion' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl">{stat.value}</p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-ivory/60">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1">
            {tabs.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setTab(entry.id)}
                className={cn(
                  'border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  tab === entry.id ? 'border-gold bg-gold text-ink' : 'border-ivory/15 text-ivory/65 hover:border-ivory/40 hover:text-ivory',
                )}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-editorial">
          {tab === 'overview' && (
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-end justify-between gap-4 border-b border-ink/12 pb-5">
                  <div>
                    <Eyebrow>The next evening</Eyebrow>
                    <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">
                      {nextReservation ? 'We have your table.' : 'Nothing in the book yet.'}
                    </h2>
                  </div>
                  <CalendarDays size={17} strokeWidth={1.2} className="mb-1 shrink-0 text-gold" />
                </div>

                {nextReservation ? (
                  <div className="mt-6 border border-ink/12 bg-cream p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-4">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Reservation</p>
                        <p className="mt-1 font-display text-2xl">{nextReservation.id}</p>
                      </div>
                      <span className="border border-gold/50 bg-gold/10 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.16em] text-olive">Confirmed</span>
                    </div>
                    <div className="grid gap-5 pt-4 sm:grid-cols-3">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Room</p>
                        <p className="mt-1 text-[12px]">{locations.find((entry) => entry.slug === nextReservation.location)?.name}</p>
                      </div>
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Date</p>
                        <p className="mt-1 text-[12px]">{formatDate(nextReservation.date, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
                      </div>
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Time &amp; guests</p>
                        <p className="mt-1 text-[12px]">{nextReservation.time} · {nextReservation.guests}</p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link to="/menu" className="link-quiet text-[9px]">See the menu</Link>
                      <button type="button" onClick={() => setTab('reservations')} className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted hover:text-ink">Manage booking</button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 border border-dashed border-ink/20 p-6">
                    <p className="text-[12px] leading-relaxed text-ink-muted">The fire is lit Tuesday to Saturday. Choose an evening and we will keep a table.</p>
                    <Button to="/reservations" variant="solid" className="mt-5">Reserve a table</Button>
                  </div>
                )}

                <div className="mt-10">
                  <div className="flex items-end justify-between gap-4 border-b border-ink/12 pb-4">
                    <div>
                      <Eyebrow>Recent orders</Eyebrow>
                      <h2 className="display mt-2 text-2xl">From the pantry.</h2>
                    </div>
                    <button type="button" onClick={() => setTab('orders')} className="text-[9px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink">
                      All orders
                    </button>
                  </div>
                  {userOrders.length ? (
                    userOrders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 py-4">
                        <div>
                          <Link to={`/order-tracking/${order.id}`} className="font-display text-lg hover:text-olive">{order.id}</Link>
                          <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-ink-muted">{formatDate(order.createdAt)} · {order.status}</p>
                        </div>
                        <div className="flex items-center gap-5">
                          <span className="text-[11px] text-ink-muted">{formatPrice(order.totals.total)}</span>
                          <Link to={`/order-tracking/${order.id}`} className="text-[8px] uppercase tracking-[0.16em] text-gold hover:text-olive">Track →</Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-5 text-[12px] text-ink-muted">No orders yet. <Link to="/order" className="underline underline-offset-2 hover:text-ink">Visit the pantry</Link>.</p>
                  )}
                </div>
              </div>

              <aside className="lg:col-span-4 lg:col-start-9">
                <div className="border border-ink/12 p-6">
                  <Eyebrow>Your details</Eyebrow>
                  <p className="mt-4 font-display text-xl">{user.name}</p>
                  <p className="mt-1 text-[11px] text-ink-muted">{user.email}</p>
                  {user.phone && <p className="text-[11px] text-ink-muted">{user.phone}</p>}
                  <button type="button" onClick={() => setTab('profile')} className="mt-4 text-[9px] font-semibold uppercase tracking-[0.16em] text-olive hover:text-ink">Edit details</button>
                  <div className="mt-5 border-t border-ink/10 pt-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Saved dishes</p>
                      <Link to="/wishlist" className="text-[8px] uppercase tracking-[0.14em] text-gold">See all</Link>
                    </div>
                    {savedItems.length ? (
                      <div className="mt-3 flex gap-2">
                        {savedItems.slice(0, 3).map((item) => (
                          <Link key={item.slug} to={`/order/${item.slug}`} className="w-1/3">
                            <Img name={item.image} alt={item.name} className="aspect-square w-full" sizes="80px" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-2 text-[10px] text-ink-muted">Nothing saved yet.</p>
                    )}
                  </div>
                </div>

                {activeOrder && (
                  <div className="mt-5 border border-gold/40 bg-gold/8 p-5">
                    <div className="flex items-center gap-2">
                      <Package size={13} strokeWidth={1.2} className="text-gold" />
                      <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">An order in progress</p>
                    </div>
                    <p className="mt-2 font-display text-lg">{activeOrder.id}</p>
                    <p className="mt-1 text-[10px] text-ink-muted">{activeOrder.fulfilment.method === 'pickup' ? 'Collection' : 'Delivery'} · {activeOrder.fulfilment.time}</p>
                    <Link to={`/order-tracking/${activeOrder.id}`} className="mt-3 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.16em] text-olive">
                      Track order <ArrowRight size={11} strokeWidth={1.3} />
                    </Link>
                  </div>
                )}

                <div className="mt-5 flex items-start gap-3 px-1">
                  <StarMark className="mt-1 h-2.5 w-2.5 shrink-0 text-gold" />
                  <p className="text-[9px] leading-relaxed text-ink-muted">
                    Your account is stored on this device. Signing out does not remove your data.
                  </p>
                </div>
              </aside>
            </div>
          )}

          {tab === 'orders' && (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-end justify-between gap-4 border-b border-ink/12 pb-5">
                  <div>
                    <Eyebrow>Your history</Eyebrow>
                    <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">Orders &amp; pantry.</h2>
                  </div>
                  <Link to="/order" className="link-quiet text-[9px]">Shop</Link>
                </div>
                {userOrders.length === 0 ? (
                  <p className="py-10 text-[12px] text-ink-muted">No orders yet.</p>
                ) : (
                  userOrders.map((order) => (
                    <div key={order.id} className="border-b border-ink/10 py-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <Link to={`/order-tracking/${order.id}`} className="font-display text-xl hover:text-olive">{order.id}</Link>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                            {formatDate(order.createdAt)} · {order.items.length} lines
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px]">{formatPrice(order.totals.total)}</p>
                          <p className={cn('mt-1 text-[8px] uppercase tracking-[0.16em]', order.status === 'completed' ? 'text-ink-muted' : 'text-gold')}>{order.status}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-5">
                        <span className="text-[10px] text-ink-muted">
                          {order.fulfilment.method === 'pickup' ? 'Collection' : 'Delivery'} · {formatDate(order.fulfilment.date, { day: 'numeric', month: 'short' })} at {order.fulfilment.time}
                        </span>
                        <Link to={`/order-tracking/${order.id}`} className="text-[8px] font-semibold uppercase tracking-[0.16em] text-olive hover:text-ink">View order →</Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="bg-cream p-5">
                  <Eyebrow>Ordering again</Eyebrow>
                  <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                    Open any order to download a receipt or add the same items back to your bag.
                  </p>
                  <Button to="/order-tracking" variant="outline" full className="mt-4">Track an order</Button>
                </div>
              </aside>
            </div>
          )}

          {tab === 'reservations' && (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-end justify-between gap-4 border-b border-ink/12 pb-5">
                  <div>
                    <Eyebrow>Your table</Eyebrow>
                    <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">Reservations.</h2>
                  </div>
                  <Link to="/reservations" className="link-quiet text-[9px]">Book</Link>
                </div>
                {userReservations.length === 0 ? (
                  <p className="py-10 text-[12px] text-ink-muted">No reservations yet. The fire is lit Tuesday to Saturday.</p>
                ) : (
                  userReservations.map((reservation) => {
                    const past = isPastDate(new Date(`${reservation.date}T12:00:00`))
                    return (
                      <div key={reservation.id} className={cn('border-b border-ink/10 py-5', reservation.status === 'cancelled' && 'opacity-45')}>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="font-display text-xl">{reservation.id}</p>
                            <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                              {locations.find((entry) => entry.slug === reservation.location)?.city} · {reservation.guests} guests
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[11px]">{formatDate(reservation.date, { weekday: 'short', day: 'numeric', month: 'short' })} · {reservation.time}</p>
                            <p className={cn('mt-1 text-[8px] uppercase tracking-[0.16em]', reservation.status === 'cancelled' ? 'text-ink-muted' : 'text-gold')}>{reservation.status}</p>
                          </div>
                        </div>
                        {reservation.occasion && <p className="mt-2 text-[10px] text-ink-muted">For {reservation.occasion.toLowerCase()}</p>}
                        {reservation.status === 'confirmed' && !past && (
                          <div className="mt-3">
                            {cancelId === reservation.id ? (
                              <div className="flex items-center gap-4">
                                <span className="text-[10px] text-ink-muted">Cancel this table?</span>
                                <button type="button" onClick={() => { cancelReservation(reservation.id); setCancelId(null) }} className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[#8a3b2a]">Yes, cancel</button>
                                <button type="button" onClick={() => setCancelId(null)} className="text-[8px] font-semibold uppercase tracking-[0.14em] text-ink-muted">Keep it</button>
                              </div>
                            ) : (
                              <button type="button" onClick={() => setCancelId(reservation.id)} className="text-[8px] font-semibold uppercase tracking-[0.14em] text-ink-muted hover:text-[#8a3b2a]">Cancel reservation</button>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  })
                )}
              </div>
              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="border border-ink/12 p-5">
                  <div className="flex items-center gap-2">
                    <MapPin size={13} strokeWidth={1.2} className="text-gold" />
                    <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Before you visit</p>
                  </div>
                  <ul className="mt-3 space-y-2 text-[10px] leading-relaxed text-ink-muted">
                    <li>Tables are held for fifteen minutes.</li>
                    <li>Allergies can be adapted with 48 hours notice.</li>
                    <li>Call +45 33 12 41 00 if plans change.</li>
                  </ul>
                </div>
              </aside>
            </div>
          )}

          {tab === 'profile' && (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Eyebrow>Your details</Eyebrow>
                <h2 className="display mt-3 text-[clamp(2rem,3.4vw,3rem)]">How we know you.</h2>
                <form onSubmit={saveProfile} className="mt-6 grid gap-5" noValidate>
                  <Field
                    label="Full name"
                    value={profile.name}
                    onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                    error={profileErrors.name}
                  />
                  <Field label="Email" value={user.email} disabled hint="Contact us to change the email on your account." />
                  <Field
                    label="Telephone"
                    value={profile.phone}
                    onChange={(event) => setProfile((current) => ({ ...current, phone: event.target.value }))}
                    error={profileErrors.phone}
                    optional
                  />
                  <div className="flex items-center gap-4">
                    <button type="submit" className="border border-ink bg-ink px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-olive">Save details</button>
                    <button type="button" onClick={signOut} className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink">
                      <LogOut size={11} /> Sign out
                    </button>
                  </div>
                </form>
              </div>
              <aside className="lg:col-span-4 lg:col-start-8">
                <div className="bg-cream p-6">
                  <UserRound size={18} strokeWidth={1.1} className="text-gold" />
                  <p className="mt-3 font-display text-xl leading-snug">A small account, not a profile.</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
                    We keep only what is needed to look after your orders and table. You can ask us to remove it at
                    any time.
                  </p>
                  <Link to="/privacy" className="mt-4 inline-block text-[8px] uppercase tracking-[0.16em] text-olive underline underline-offset-4">Privacy policy</Link>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

