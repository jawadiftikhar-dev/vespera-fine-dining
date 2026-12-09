import { useEffect, useState, type FormEvent } from 'react'
import { Check, ArrowRight } from 'lucide-react'
import { cn, addDays, dateKey, formatDate } from '../../lib/format'
import { isEmail, isPhone } from '../../lib/validation'
import { privateSpaces, cateringPackages } from '../../data/site'
import { useStore } from '../../context/StoreContext'
import { Field, TextAreaField, SelectField, Checkbox } from '../ui/Field'
import { Eyebrow, StarMark } from '../ui/Eyebrow'

type Kind = 'private' | 'catering'

export function EnquiryForm({ kind, preset }: { kind: Kind; preset?: string }) {
  const { saveEnquiry, notify } = useStore()
  const options = kind === 'private'
    ? privateSpaces.map((space) => ({ value: space.name, label: `${space.name} · ${space.location}` }))
    : cateringPackages.map((item) => ({ value: item.name, label: `${item.name} · ${item.price}` }))
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: '12',
    type: options[0]?.value ?? '',
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [reference, setReference] = useState('')

  useEffect(() => {
    if (preset) setForm((current) => ({ ...current, type: preset }))
  }, [preset])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!isPhone(form.phone)) next.phone = 'Enter a telephone number.'
    if (!form.date) next.date = 'Choose a preferred date.'
    if (!form.consent) next.consent = 'Please allow us to contact you about this enquiry.'
    setErrors(next)
    if (Object.keys(next).length) return
    saveEnquiry({
      kind,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      date: form.date,
      guests: Number(form.guests),
      type: form.type,
      message: form.message.trim(),
    })
    const ref = `EVT-${Math.floor(1000 + Math.random() * 9000)}`
    setReference(ref)
    notify(`Enquiry ${ref} received. Our events team will be in touch.`)
    window.scrollTo({ top: 120, behavior: 'smooth' })
  }

  if (reference) {
    return (
      <div className="border border-gold/40 bg-gold/8 p-7 md:p-9">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink">
          <Check size={19} strokeWidth={2} />
        </span>
        <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.8rem)]">Thank you, {form.name.split(' ')[0]}.</h3>
        <p className="mt-3 max-w-lg text-[12.5px] leading-[1.9] text-ink-muted">
          Your enquiry is with our events team. We will reply within two working days with a proposal and a few
          questions. If it is urgent, call us on +45 33 12 41 00.
        </p>
        <dl className="mt-6 grid gap-4 border-t border-ink/12 pt-5 sm:grid-cols-3">
          <div>
            <dt className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Reference</dt>
            <dd className="mt-1 font-display text-xl">{reference}</dd>
          </div>
          <div>
            <dt className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Preferred date</dt>
            <dd className="mt-1 text-[12px]">{formatDate(form.date)}</dd>
          </div>
          <div>
            <dt className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Format</dt>
            <dd className="mt-1 text-[12px]">{form.type}</dd>
          </div>
        </dl>
        <p className="mt-6 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
          This is a demonstration enquiry · saved on this device only.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <div className="flex items-center justify-between gap-4 border-b border-ink/12 pb-4">
        <Eyebrow>{kind === 'private' ? 'Private dining enquiry' : 'Catering enquiry'}</Eyebrow>
        <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
          <StarMark className="h-2.5 w-2.5 text-gold" /> Reply within two days
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          label="Telephone"
          type="tel"
          value={form.phone}
          onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
          error={errors.phone}
          autoComplete="tel"
        />
        <SelectField
          label={kind === 'private' ? 'Preferred room' : 'Preferred format'}
          value={form.type}
          onChange={(event) => setForm((current) => ({ ...current, type: event.target.value }))}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </SelectField>
        <Field
          label="Preferred date"
          type="date"
          min={dateKey(new Date())}
          max={dateKey(addDays(new Date(), 365))}
          value={form.date}
          onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
          error={errors.date}
        />
        <SelectField
          label="Number of guests"
          value={form.guests}
          onChange={(event) => setForm((current) => ({ ...current, guests: event.target.value }))}
        >
          {Array.from({ length: 25 }, (_, index) => 6 + index * 2).map((count) => (
            <option key={count} value={count}>{count} guests</option>
          ))}
          <option value="60">60+ guests</option>
        </SelectField>
      </div>
      <TextAreaField
        label="Tell us about the occasion"
        value={form.message}
        onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
        placeholder="A wedding, a birthday, a company dinner, a launch. Tell us what you have in mind."
        rows={4}
        optional
      />
      <Checkbox
        label={<span>I am happy for Vespera to contact me about this enquiry. Details stay on this device in this demonstration.</span>}
        checked={form.consent}
        onChange={(event) => setForm((current) => ({ ...current, consent: event.target.checked }))}
        error={errors.consent}
      />
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-[9px] leading-relaxed text-ink-muted">
          Or write directly to <a href="mailto:events@vespera.dk" className="underline underline-offset-2 hover:text-ink">events@vespera.dk</a>.
        </p>
        <button
          type="submit"
          className={cn(
            'inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive',
          )}
        >
          Send enquiry <ArrowRight size={13} strokeWidth={1.3} />
        </button>
      </div>
    </form>
  )
}
