import { useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Download, MapPin, Users } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { addDays, cn, dateKey, formatDate, isPastDate, isValidDateKey } from '../lib/format'
import { isEmail, isPhone } from '../lib/validation'
import { isClosedDay, slotsFor } from '../lib/commerce'
import { locations } from '../data/locations'
import { occasions } from '../data/site'
import { useStore } from '../context/StoreContext'
import type { Reservation } from '../types'
import { PageHero } from '../components/site/PageHero'
import { ReservationCalendar } from '../components/site/ReservationCalendar'
import { Img } from '../components/ui/Img'
import { Field, TextAreaField, SelectField, Checkbox } from '../components/ui/Field'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'

const stepLabels = ['The table', 'Your details', 'Confirmed']

function makeIcs(reservation: Reservation, city: string, address: string): string {
  const [year, month, day] = reservation.date.split('-').map(Number)
  const [hour, minute] = reservation.time.split(':').map(Number)
  const start = new Date(year, month - 1, day, hour, minute)
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000)
  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vespera//Reservation//EN',
    'BEGIN:VEVENT',
    `UID:${reservation.id}@vespera.dk`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Dinner at Vespera ${city}`,
    `LOCATION:${address}, ${city}`,
    `DESCRIPTION:Reservation ${reservation.id} for ${reservation.guests} guests. Please arrive five minutes before.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export default function ReservationsPage() {
  usePageMeta(
    'Reserve a table',
    'Reserve a table at Vespera Copenhagen, Aarhus or Stockholm. Check live availability, choose your guests and book in under a minute.',
    { image: '/images/dining-window-1100.webp' },
  )
  const [params] = useSearchParams()
  const { createReservation, user, notify } = useStore()
  const initialLocation = locations.find((entry) => entry.slug === params.get('location'))?.slug ?? 'copenhagen'
  const paramGuests = Number(params.get('guests'))
  const paramDate = params.get('date') ?? ''
  const latestDateKey = dateKey(addDays(new Date(), 60))
  const validDate =
    isValidDateKey(paramDate) &&
    !isClosedDay(paramDate) &&
    !isPastDate(new Date(`${paramDate}T12:00:00`)) &&
    paramDate <= latestDateKey
      ? paramDate
      : ''

  const [step, setStep] = useState(0)
  const [locationSlug, setLocationSlug] = useState(initialLocation)
  const [guests, setGuests] = useState(Number.isFinite(paramGuests) && paramGuests >= 1 && paramGuests <= 8 ? paramGuests : 2)
  const [date, setDate] = useState(validDate)
  const [time, setTime] = useState('')
  const [details, setDetails] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    occasion: 'Just dinner',
    dietary: '',
    notes: '',
    terms: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirmation, setConfirmation] = useState<Reservation | null>(null)

  const location = locations.find((entry) => entry.slug === locationSlug) ?? locations[0]
  const slots = useMemo(() => (date && !isClosedDay(date) ? slotsFor(locationSlug, date) : []), [date, locationSlug])
  const hasTimes = slots.some((slot) => slot.available)

  const selectDate = (value: string) => {
    setDate(value)
    setTime('')
    setErrors({})
  }

  const validateTable = () => {
    const next: Record<string, string> = {}
    if (!isValidDateKey(date)) next.date = 'Choose a date for your evening.'
    else if (isPastDate(new Date(`${date}T12:00:00`))) next.date = 'Please choose a date in the future.'
    else if (date > latestDateKey) next.date = 'Tables open sixty days ahead. Please choose an earlier date.'
    else if (isClosedDay(date)) next.date = 'We are closed on Sundays and Mondays.'
    if (!time) next.time = 'Choose a time.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goToDetails = () => {
    if (!validateTable()) return
    setStep(1)
    window.scrollTo({ top: 180, behavior: 'smooth' })
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!details.name.trim()) next.name = 'Please enter your name.'
    if (!isEmail(details.email)) next.email = 'Enter a valid email address.'
    if (!isPhone(details.phone)) next.phone = 'A telephone number helps us reach you on the day.'
    if (!details.terms) next.terms = 'Please accept the reservation policy.'
    setErrors(next)
    if (Object.keys(next).length) return

    const reservation = createReservation({
      location: locationSlug,
      guests,
      date,
      time,
      name: details.name.trim(),
      email: details.email.trim(),
      phone: details.phone.trim(),
      occasion: details.occasion,
      dietary: details.dietary.trim() || undefined,
      notes: details.notes.trim() || undefined,
      userEmail: user?.email ?? details.email.trim(),
    })
    setConfirmation(reservation)
    setStep(2)
    notify('Your table is held. We look forward to seeing you.', 'success')
    window.scrollTo({ top: 120, behavior: 'smooth' })
  }

  const downloadIcs = () => {
    if (!confirmation) return
    const ics = makeIcs(confirmation, location.city, `${location.address}, ${location.postal}`)
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `vespera-${confirmation.id}.ics`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
    notify('Calendar invitation downloaded.')
  }

  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title={
          <>
            Your table,
            <br />
            <em className="text-gold">held.</em>
          </>
        }
        intro="Fourteen tables in Copenhagen, forty-six by the river in Aarhus, thirty-eight in Stockholm. Choose a room and a date; the rest is our pleasure."
        image="dining-window"
        imageAlt="A table set by the window at Vespera"
        imageAspect="aspect-[4/5]"
        meta={[
          { label: 'Dinner', value: 'Tuesday – Saturday, from 17:30' },
          { label: 'Menus', value: '7 or 11 courses' },
          { label: 'Bookings', value: '60 days ahead' },
        ]}
      />

      <section className="bg-ivory pb-20 pt-8 md:pb-28">
        <div className="container-editorial">
          <ol className="grid grid-cols-3 gap-2 border-b border-ink/12 pb-5">
            {stepLabels.map((label, index) => (
              <li key={label}>
                <div className={cn('h-0.5 w-full', index <= step ? 'bg-gold' : 'bg-ink/12')} />
                <div className={cn('flex items-center gap-2 pt-3 text-[8px] uppercase tracking-[0.18em]', index === step ? 'text-ink' : index < step ? 'text-olive' : 'text-ink-muted')}>
                  <span className="font-display text-[10px] italic">0{index + 1}</span>
                  {label}
                  {index < step && <Check size={9} />}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              {step === 0 && (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-5">
                    <div>
                      <Eyebrow>Step one</Eyebrow>
                      <h2 className="display mt-3 text-[clamp(2.2rem,3.8vw,3.4rem)]">Choose your evening.</h2>
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">All times are local</p>
                  </div>

                  <div className="mt-7">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">The room</h3>
                      <span className="text-[9px] text-ink-muted">{location.seats} seats</span>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {locations.map((entry) => (
                        <button
                          key={entry.slug}
                          type="button"
                          onClick={() => { setLocationSlug(entry.slug); setTime(''); setErrors({}) }}
                          aria-pressed={locationSlug === entry.slug}
                          className={cn(
                            'border p-4 text-left transition-colors',
                            locationSlug === entry.slug ? 'border-gold bg-gold/8' : 'border-ink/12 hover:border-ink/30',
                          )}
                        >
                          <span className="flex items-center justify-between">
                            <span className="font-display text-[1.2rem]">{entry.city}</span>
                            {locationSlug === entry.slug && <Check size={11} className="text-gold" />}
                          </span>
                          <span className="mt-1 block text-[9px] leading-relaxed text-ink-muted">{entry.address} · {entry.postal}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 grid gap-7 border-t border-ink/10 pt-6 sm:grid-cols-[180px_1fr]">
                    <div>
                      <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">Guests</h3>
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setGuests(count)}
                            aria-pressed={guests === count}
                            className={cn(
                              'flex h-10 w-10 items-center justify-center border text-[11px] tabular-nums transition-colors',
                              guests === count ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink-muted hover:border-ink/40',
                            )}
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-[9px] leading-relaxed text-ink-muted">
                        For 9 guests or more, please <Link to="/private-dining" className="underline underline-offset-2 hover:text-ink">enquire about private dining</Link>.
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">Date</h3>
                        {date && <span className="text-[9px] uppercase tracking-[0.14em] text-gold">{formatDate(date)}</span>}
                      </div>
                      <div className="mt-3">
                        <ReservationCalendar value={date} onChange={selectDate} branchName={location.city} />
                        {errors.date && <p className="mt-2 text-[11px] text-[#8a3b2a]" role="alert">{errors.date}</p>}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-ink/10 pt-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-muted">Time</h3>
                      <span className="flex items-center gap-1.5 text-[9px] text-ink-muted">
                        <Clock size={11} /> {date ? formatDate(date, { weekday: 'long' }) : 'Choose a date'}
                      </span>
                    </div>
                    {!date ? (
                      <p className="mt-3 border border-dashed border-ink/15 px-4 py-6 text-center text-[11px] text-ink-muted">
                        Choose a date above to see available times.
                      </p>
                    ) : isClosedDay(date) ? (
                      <p className="mt-3 border border-dashed border-ink/15 px-4 py-6 text-center text-[11px] text-ink-muted">
                        The dining room is closed on this day. Please choose another date.
                      </p>
                    ) : !hasTimes ? (
                      <p className="mt-3 border border-dashed border-ink/15 px-4 py-6 text-center text-[11px] text-ink-muted">
                        This evening is fully booked. Try another date — we would love to see you.
                      </p>
                    ) : (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {slots.map((slot) => (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => { setTime(slot.time); setErrors({}) }}
                            aria-pressed={time === slot.time}
                            className={cn(
                              'min-w-[74px] border px-4 py-2.5 text-[11px] tabular-nums transition-colors',
                              time === slot.time
                                ? 'border-ink bg-ink text-ivory'
                                : slot.available
                                  ? 'border-ink/15 text-ink-muted hover:border-gold hover:text-ink'
                                  : 'cursor-not-allowed border-ink/8 text-ink/20 line-through',
                            )}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    )}
                    {errors.time && <p className="mt-2 text-[11px] text-[#8a3b2a]" role="alert">{errors.time}</p>}
                    <p className="mt-3 text-[10px] text-ink-muted">
                      Tables are held for fifteen minutes. If you are running late, call us and we will do our best.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-center">
                    <Link to="/menu" className="text-[9px] uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                      See the menu first
                    </Link>
                    <button
                      type="button"
                      onClick={goToDetails}
                      className="inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
                    >
                      Continue <ArrowRight size={13} strokeWidth={1.3} />
                    </button>
                  </div>
                </div>
              )}

              {step === 1 && (
                <form onSubmit={submit}>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-5">
                    <div>
                      <Eyebrow>Step two</Eyebrow>
                      <h2 className="display mt-3 text-[clamp(2.2rem,3.8vw,3.4rem)]">A name for the table.</h2>
                    </div>
                    <button type="button" onClick={() => setStep(0)} className="text-[9px] uppercase tracking-[0.16em] text-gold hover:text-olive">
                      Change table
                    </button>
                  </div>

                  <div className="mt-6 border border-ink/12 bg-cream p-4">
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      <span className="flex items-center gap-2"><MapPin size={12} className="text-gold" /> {location.city}</span>
                      <span className="flex items-center gap-2"><CalendarDays size={12} className="text-gold" /> {formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                      <span className="flex items-center gap-2"><Clock size={12} className="text-gold" /> {time}</span>
                      <span className="flex items-center gap-2"><Users size={12} className="text-gold" /> {guests} {guests === 1 ? 'guest' : 'guests'}</span>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      value={details.name}
                      onChange={(event) => setDetails((current) => ({ ...current, name: event.target.value }))}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Field
                      label="Email"
                      type="email"
                      value={details.email}
                      onChange={(event) => setDetails((current) => ({ ...current, email: event.target.value }))}
                      error={errors.email}
                      autoComplete="email"
                    />
                    <Field
                      label="Telephone"
                      type="tel"
                      value={details.phone}
                      onChange={(event) => setDetails((current) => ({ ...current, phone: event.target.value }))}
                      error={errors.phone}
                      autoComplete="tel"
                    />
                    <SelectField
                      label="Occasion"
                      optional
                      value={details.occasion}
                      onChange={(event) => setDetails((current) => ({ ...current, occasion: event.target.value }))}
                    >
                      {occasions.map((occasion) => (
                        <option key={occasion} value={occasion}>{occasion}</option>
                      ))}
                    </SelectField>
                    <Field
                      label="Dietary requirements"
                      optional
                      value={details.dietary}
                      onChange={(event) => setDetails((current) => ({ ...current, dietary: event.target.value }))}
                      placeholder="Allergies, vegetarian, no shellfish…"
                      className="sm:col-span-2"
                      hint="We can adapt the menu with 48 hours notice."
                    />
                    <TextAreaField
                      label="Anything else?"
                      optional
                      value={details.notes}
                      onChange={(event) => setDetails((current) => ({ ...current, notes: event.target.value }))}
                      placeholder="A quiet table, a birthday, a wheelchair, a favourite wine."
                      className="sm:col-span-2"
                      rows={3}
                    />
                  </div>

                  <div className="mt-5">
                    <Checkbox
                      label={
                        <span>
                          I understand that tables are held for fifteen minutes and that cancellations within 48 hours
                          may be charged. I accept the <Link to="/terms" className="underline underline-offset-2 hover:text-ink">reservation policy</Link>.
                        </span>
                      }
                      checked={details.terms}
                      onChange={(event) => setDetails((current) => ({ ...current, terms: event.target.checked }))}
                      error={errors.terms}
                    />
                  </div>

                  <div className="mt-7 flex flex-col justify-between gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-center">
                    <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                      <ArrowLeft size={13} strokeWidth={1.3} /> Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
                    >
                      Confirm reservation <Check size={13} strokeWidth={1.4} />
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && confirmation && (
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink">
                      <Check size={18} strokeWidth={2} />
                    </span>
                    <Eyebrow>Your table is held</Eyebrow>
                  </div>
                  <h2 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.2rem)]">We will see you soon.</h2>
                  <p className="mt-4 max-w-lg text-[13px] leading-[1.9] text-ink-muted">
                    A confirmation has been saved to this device. If you need to change anything, call us on +45 33 12
                    41 00 or quote your reservation number.
                  </p>

                  <div className="mt-8 border border-ink/12">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 px-5 py-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.18em] text-ink-muted">Reservation</p>
                        <p className="mt-1 font-display text-2xl">{confirmation.id}</p>
                      </div>
                      <span className="border border-gold/50 bg-gold/10 px-3 py-2 text-[8px] uppercase tracking-[0.16em] text-olive">Confirmed</span>
                    </div>
                    <div className="grid gap-5 px-5 py-5 sm:grid-cols-2">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">The room</p>
                        <p className="mt-1 font-display text-lg">{location.name}</p>
                        <p className="text-[10.5px] leading-relaxed text-ink-muted">{location.address}, {location.postal}</p>
                      </div>
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Date &amp; time</p>
                        <p className="mt-1 font-display text-lg">{formatDate(confirmation.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                        <p className="text-[10.5px] text-ink-muted">{confirmation.time} · {confirmation.guests} {confirmation.guests === 1 ? 'guest' : 'guests'}</p>
                      </div>
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Under the name</p>
                        <p className="mt-1 text-[12px]">{confirmation.name}</p>
                        <p className="text-[10.5px] text-ink-muted">{confirmation.email}</p>
                      </div>
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">Menu</p>
                        <p className="mt-1 text-[12px]">Ember or Solstice</p>
                        <Link to="/menu" className="text-[9px] uppercase tracking-[0.14em] text-gold hover:text-olive">See the menus</Link>
                      </div>
                    </div>
                    {confirmation.dietary && (
                      <div className="border-t border-ink/10 px-5 py-4">
                        <p className="text-[8px] uppercase tracking-[0.18em] text-ink-muted">We have noted</p>
                        <p className="mt-1 text-[11px] text-ink-muted">{confirmation.dietary}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={downloadIcs} className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-ivory">
                      <Download size={12} strokeWidth={1.3} /> Add to calendar
                    </button>
                    <Link to="/account" className="inline-flex items-center gap-2 border border-ink/20 px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted transition-colors hover:border-ink hover:text-ink">
                      Manage in your account
                    </Link>
                    <button type="button" onClick={() => { setStep(0); setConfirmation(null); setDate(''); setTime('') }} className="inline-flex items-center gap-2 px-3 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-muted hover:text-ink">
                      Book another table
                    </button>
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-3 lg:col-start-10">
              <div className="sticky top-28">
                <Img name="dining-reflection" alt="Candlelight and glassware at a set table" className="mx-auto aspect-[3/4] w-full max-w-[420px] lg:max-w-none" sizes="(max-width: 1024px) 100vw, 24vw" />
                <div className="mt-4 border-t border-ink/12 pt-4">
                  <p className="eyebrow text-olive">Your evening</p>
                  <div className="mt-3 space-y-2 text-[11px]">
                    <div className="flex justify-between gap-3"><span className="text-ink-muted">Room</span><span className="text-right">{location.city}</span></div>
                    <div className="flex justify-between gap-3"><span className="text-ink-muted">Date</span><span className="text-right">{date ? formatDate(date, { day: 'numeric', month: 'short' }) : '—'}</span></div>
                    <div className="flex justify-between gap-3"><span className="text-ink-muted">Time</span><span className="text-right">{time || '—'}</span></div>
                    <div className="flex justify-between gap-3"><span className="text-ink-muted">Guests</span><span className="text-right">{guests}</span></div>
                  </div>
                </div>
                <div className="mt-5 border-t border-ink/12 pt-4">
                  <div className="flex items-center gap-2">
                    <StarMark className="h-3 w-3 text-gold" />
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Good to know</p>
                  </div>
                  <ul className="mt-3 space-y-2 text-[10px] leading-relaxed text-ink-muted">
                    <li>Tables are held for fifteen minutes.</li>
                    <li>Allow three hours for the Solstice menu.</li>
                    <li>Cancellations within 48 hours may be charged 350 kr. per guest.</li>
                    <li>Please tell us about allergies at least 48 hours ahead.</li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
