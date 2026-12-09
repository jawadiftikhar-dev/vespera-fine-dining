import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { isEmail } from '../lib/validation'
import { locations } from '../data/locations'
import { useStore } from '../context/StoreContext'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Img } from '../components/ui/Img'
import { Field, TextAreaField, SelectField } from '../components/ui/Field'
import { RoomMap } from '../components/site/RoomMap'

const subjects = ['General enquiry', 'Reservations', 'Private dining', 'Catering', 'Press', 'Careers', 'Accessibility']

export default function ContactPage() {
  usePageMeta(
    'Contact',
    'Contact Vespera in Copenhagen, Aarhus or Stockholm. Reservations, private dining, press and general enquiries.',
    { image: '/images/dining-sunlit-1100.webp' },
  )
  const { saveEnquiry, notify } = useStore()
  const [form, setForm] = useState({ name: '', email: '', subject: subjects[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [reference, setReference] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 15) next.message = 'Tell us a little more — at least 15 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    saveEnquiry({ kind: 'contact', ...form })
    const ref = `MSG-${Math.floor(1000 + Math.random() * 9000)}`
    setReference(ref)
    notify('Your message has reached us. We will reply within two working days.')
    window.scrollTo({ top: 260, behavior: 'smooth' })
  }

  return (
    <>
      <section className="bg-ivory pb-12 pt-28 md:pt-36">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <div className="flex items-center gap-3">
              <StarMark className="h-3 w-3 text-gold" />
              <p className="eyebrow text-olive">Contact</p>
            </div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">A real person answers</p>
          </div>
          <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="display text-[clamp(3.5rem,8vw,8rem)] leading-[0.85]">
                Say <em className="text-gold">hello.</em>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-[12.5px] leading-[1.9] text-ink-muted">
                For a table, a private room, a question about an order or a note for the kitchen. We are a small team,
                and we read everything.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-16 md:pb-24">
        <div className="container-editorial">
          <Img
            name="dining-sunlit"
            alt="The Vespera dining room in daylight"
            className="aspect-[16/7] w-full"
            sizes="100vw"
          />
          <div className="grid gap-12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>Write to us</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2.4rem,4.2vw,3.8rem)]">What is on your mind?</h2>

              {reference ? (
                <div className="mt-7 border border-gold/40 bg-gold/8 p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink"><Check size={18} strokeWidth={2} /></span>
                  <h3 className="display mt-4 text-[2rem]">Thank you, {form.name.split(' ')[0]}.</h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">
                    Your message is with us. We reply to every enquiry within two working days. If it is urgent, call
                    +45 33 12 41 00.
                  </p>
                  <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-ink-muted">Reference {reference}</p>
                  <button type="button" onClick={() => { setReference(''); setForm({ name: '', email: '', subject: subjects[0], message: '' }) }} className="mt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-olive hover:text-ink">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-7 grid gap-5" noValidate>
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
                  </div>
                  <SelectField
                    label="Subject"
                    value={form.subject}
                    onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </SelectField>
                  <TextAreaField
                    label="Message"
                    rows={6}
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    error={errors.message}
                    placeholder="Tell us what we can help with."
                    hint={`${form.message.length} characters`}
                  />
                  <div className="flex flex-col justify-between gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-center">
                    <p className="max-w-xs text-[9px] leading-relaxed text-ink-muted">
                      This demonstration form stores your message in this browser only. Please do not send sensitive
                      information.
                    </p>
                    <button type="submit" className="inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive">
                      Send message <Mail size={12} strokeWidth={1.3} />
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="bg-cream p-6">
                <Eyebrow>Direct lines</Eyebrow>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Reservations &amp; general</p>
                    <a href="mailto:hello@vespera.dk" className="mt-1 block font-display text-lg underline-offset-4 hover:underline">hello@vespera.dk</a>
                    <a href="tel:+4533124100" className="mt-1 flex items-center gap-2 text-[11px] text-ink-muted hover:text-ink"><Phone size={11} strokeWidth={1.3} /> +45 33 12 41 00</a>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Private dining &amp; events</p>
                    <a href="mailto:events@vespera.dk" className="mt-1 block text-[12px] underline-offset-4 hover:underline">events@vespera.dk</a>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">The pantry &amp; orders</p>
                    <a href="mailto:pantry@vespera.dk" className="mt-1 block text-[12px] underline-offset-4 hover:underline">pantry@vespera.dk</a>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Press</p>
                    <a href="mailto:press@vespera.dk" className="mt-1 block text-[12px] underline-offset-4 hover:underline">press@vespera.dk</a>
                  </div>
                </div>
                <div className="mt-5 border-t border-ink/10 pt-4">
                  <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Office hours</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">Tuesday – Saturday, 10:00 – 17:00</p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">The rooms</p>
                <div className="mt-2">
                  {locations.map((location) => (
                    <Link key={location.slug} to={`/locations/${location.slug}`} className="group flex items-center justify-between gap-4 border-b border-ink/10 py-3">
                      <span>
                        <span className="block text-[12px]">{location.city}</span>
                        <span className="mt-0.5 block text-[9px] text-ink-muted">{location.address}</span>
                      </span>
                      <MapPin size={12} strokeWidth={1.3} className="shrink-0 text-gold" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <Link to="/faq" className="link-quiet text-[9px]">Read the FAQ</Link>
                <Link to="/reservations" className="link-quiet ml-5 text-[9px]">Reserve a table</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-editorial">
          <div className="border-t border-ink/12 pt-8">
            <div className="flex items-center justify-between gap-4 pb-4">
              <Eyebrow>Copenhagen · Havnegade</Eyebrow>
              <p className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">Illustration map for orientation</p>
            </div>
            <RoomMap location={locations[0]} />
          </div>
        </div>
      </section>
    </>
  )
}
