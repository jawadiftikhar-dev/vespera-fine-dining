import { useMemo, useState, type FormEvent } from 'react'
import { BadgeCheck, PenLine, Quote, Star } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { cn, formatDate } from '../lib/format'
import { ratingBreakdown } from '../data/reviews'
import { locations } from '../data/locations'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { StarRating } from '../components/ui/StarRating'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { Field, TextAreaField, SelectField } from '../components/ui/Field'

type Sort = 'newest' | 'highest' | 'lowest'

export default function ReviewsPage() {
  usePageMeta(
    'Reviews',
    'Read what guests say about Vespera, and share your own evening. Two Michelin stars, three dining rooms and 312 recent reviews.',
    { image: '/images/oyster-table-1100.webp' },
  )
  const { reviews, addReview, notify } = useStore()
  const [locationFilter, setLocationFilter] = useState('All')
  const [ratingFilter, setRatingFilter] = useState(0)
  const [sort, setSort] = useState<Sort>('newest')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({
    name: '',
    location: 'Copenhagen',
    rating: 0,
    title: '',
    body: '',
    visit: new Date().toISOString().slice(0, 7),
    dish: '',
  })

  const mine = reviews.filter((review) => review.mine)
  const totalReviews = 312 + mine.length
  const totalStars = ratingBreakdown.reduce((sum, entry) => sum + entry.stars * entry.count, 0) + mine.reduce((sum, entry) => sum + entry.rating, 0)
  const average = totalStars / totalReviews
  const distribution = ratingBreakdown.map((entry) => ({
    ...entry,
    count: entry.count + mine.filter((review) => review.rating === entry.stars).length,
  }))

  const filtered = useMemo(() => {
    let result = reviews.filter((review) => {
      if (locationFilter !== 'All' && review.location !== locationFilter) return false
      if (ratingFilter && review.rating !== ratingFilter) return false
      return true
    })
    result = [...result].sort((a, b) => {
      if (sort === 'highest') return b.rating - a.rating
      if (sort === 'lowest') return a.rating - b.rating
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
    return result
  }, [reviews, locationFilter, ratingFilter, sort])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (form.rating === 0) next.rating = 'Choose a rating.'
    if (form.title.trim().length < 3) next.title = 'Give your evening a title.'
    if (form.body.trim().length < 30) next.body = 'Tell us a little more — at least 30 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    const month = new Date(`${form.visit}-01T12:00:00`)
    addReview({
      name: form.name.trim(),
      location: form.location,
      rating: form.rating,
      title: form.title.trim(),
      body: form.body.trim(),
      visit: new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(month),
      dish: form.dish.trim() || undefined,
    })
    setSubmitted(true)
    notify('Thank you — your review is now on the wall.')
    setForm({ name: '', location: 'Copenhagen', rating: 0, title: '', body: '', visit: new Date().toISOString().slice(0, 7), dish: '' })
  }

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-28 text-ivory md:pb-24 md:pt-36">
        <StarMark className="pointer-events-none absolute -right-10 top-20 h-[30vw] w-[30vw] text-ivory/[0.035]" />
        <div className="container-editorial relative">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/12 pb-5">
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ivory/60">
              <span>Vespera</span><span aria-hidden="true">/</span><span className="text-ivory/70">Reviews</span>
            </div>
            <button type="button" onClick={() => document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-gold transition-colors hover:text-ivory">
              <PenLine size={12} strokeWidth={1.3} /> Write a review
            </button>
          </div>

          <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow dark>From the guest book</Eyebrow>
              <h1 className="display mt-5 text-[clamp(3.4rem,7vw,7rem)]">
                What the room
                <br />
                <em className="text-gold">said.</em>
              </h1>
              <p className="mt-6 max-w-lg text-[13px] leading-[1.9] text-ivory/65">
                A selection of notes from the past few months, collected from our booking system and the guest book by
                the door. We publish the four-star evenings too.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="border border-ivory/15 p-6">
                <div className="flex items-end gap-4">
                  <p className="font-display text-[4.5rem] leading-none text-ivory">{average.toFixed(1)}</p>
                  <div className="pb-2">
                    <StarRating value={average} dark size={13} />
                    <p className="mt-1.5 text-[8px] uppercase tracking-[0.16em] text-ivory/60">{totalReviews} verified reviews</p>
                  </div>
                </div>
                <div className="mt-5 space-y-2 border-t border-ivory/10 pt-4">
                  {distribution.map((entry) => (
                    <div key={entry.stars} className="flex items-center gap-3">
                      <span className="w-3 text-[9px] text-ivory/60">{entry.stars}</span>
                      <Star size={8} className="fill-gold text-gold" aria-hidden="true" />
                      <div className="h-px flex-1 bg-ivory/10">
                        <div className="h-px bg-gold/70" style={{ width: `${(entry.count / totalReviews) * 100}%` }} />
                      </div>
                      <span className="w-7 text-right text-[8px] tabular-nums text-ivory/60">{entry.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20">
        <div className="container-editorial">
          <div className="sticky top-[76px] z-30 -mx-6 flex flex-wrap items-center gap-3 border-b border-ink/10 bg-ivory/95 px-6 py-3 md:top-[88px] md:mx-0 md:px-0">
            <label htmlFor="review-location" className="sr-only">Filter by location</label>
            <select id="review-location" value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)} className="border border-ink/15 bg-transparent px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-muted outline-none focus:border-gold">
              <option value="All">All rooms</option>
              {locations.map((location) => (
                <option key={location.slug} value={location.city}>{location.city}</option>
              ))}
            </select>
            <div className="flex items-center gap-1">
              {[0, 5, 4, 3].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setRatingFilter(rating)}
                  aria-pressed={ratingFilter === rating}
                  className={cn(
                    'border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors',
                    ratingFilter === rating ? 'border-ink bg-ink text-ivory' : 'border-transparent text-ink-muted hover:border-ink/20 hover:text-ink',
                  )}
                >
                  {rating === 0 ? 'All ratings' : `${rating}★`}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden text-[9px] uppercase tracking-[0.14em] text-ink-muted sm:block">{filtered.length} notes</span>
              <label htmlFor="review-sort" className="sr-only">Sort reviews</label>
              <select id="review-sort" value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="border-0 bg-transparent text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-muted outline-none">
                <option value="newest">Newest</option>
                <option value="highest">Highest rated</option>
                <option value="lowest">Lowest rated</option>
              </select>
            </div>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="py-20 text-center">
                  <StarMark className="mx-auto h-4 w-4 text-gold" />
                  <p className="mt-4 font-display text-3xl">No notes match that combination.</p>
                  <button type="button" onClick={() => { setLocationFilter('All'); setRatingFilter(0) }} className="link-quiet mt-5">All reviews</button>
                </div>
              ) : (
                <div>
                  {filtered.map((review) => (
                    <article key={review.id} className={cn('border-b border-ink/12 py-8 first:pt-0', review.mine && 'bg-gold/[0.04] px-4')}>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <StarRating value={review.rating} size={11} />
                        <span className="text-[8px] uppercase tracking-[0.16em] text-ink-muted">{formatDate(review.date)}</span>
                        <span className="text-[8px] uppercase tracking-[0.16em] text-gold">{review.location}</span>
                        {review.verified && (
                          <span className="flex items-center gap-1 text-[8px] uppercase tracking-[0.14em] text-olive">
                            <BadgeCheck size={11} strokeWidth={1.3} /> Verified diner
                          </span>
                        )}
                        {review.mine && <span className="border border-gold/40 px-2 py-0.5 text-[7px] uppercase tracking-[0.14em] text-olive">Your review</span>}
                      </div>
                      <h2 className="display mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)]">{review.title}</h2>
                      <p className="mt-2.5 max-w-2xl text-[12.5px] leading-[1.9] text-ink-muted">{review.body}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[9px] uppercase tracking-[0.14em] text-ink-muted">
                        <span>{review.name}</span>
                        <span>{review.visit}</span>
                        {review.dish && <span className="normal-case tracking-normal text-ink-muted">On {review.dish}</span>}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="lg:col-span-3 lg:col-start-10">
              <div className="sticky top-28">
                <div className="overflow-hidden">
                  <Img name="oyster-table" alt="The cold pantry at Vespera" className="mx-auto aspect-[4/5] w-full max-w-[420px] lg:max-w-none" sizes="(max-width: 1024px) 100vw, 24vw" />
                </div>
                <div className="mt-5">
                  <Quote size={20} strokeWidth={1} className="text-gold" />
                  <p className="mt-3 font-display text-[1.3rem] italic leading-snug text-ink-muted">
                    “The best compliment is when a guest loses track of time.”
                  </p>
                  <p className="mt-2 text-[8px] uppercase tracking-[0.16em] text-ink-muted">Jonas Bjerre · restaurant director</p>
                </div>
                <button
                  type="button"
                  onClick={() => document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-6 flex w-full items-center justify-between border border-ink/15 px-4 py-3 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  Share your evening <PenLine size={12} strokeWidth={1.3} />
                </button>
                <p className="mt-3 text-[9px] leading-relaxed text-ink-muted">
                  Reviews are moderated by the restaurant. We do not remove a note because it is critical.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="review-form" className="scroll-mt-24 bg-[#DDE1D4] py-16 md:py-24">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Your evening</Eyebrow>
              <h2 className="display mt-4 text-[clamp(2.5rem,4.2vw,3.9rem)]">
                Leave a note
                <br />
                in the book.
              </h2>
              <p className="mt-5 max-w-sm text-[12px] leading-[1.9] text-ink-muted">
                Tell us what you remember. The food, the room, the service — or the thing we could have done better.
                We read every note.
              </p>
              <div className="mt-7 border-t border-ink/15 pt-4">
                <p className="text-[9px] uppercase tracking-[0.16em] text-ink-muted">Average reply time</p>
                <p className="mt-1 font-display text-xl">Two working days</p>
              </div>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              {submitted ? (
                <div className="border border-gold/40 bg-ivory p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink"><StarMark className="h-4 w-4" /></span>
                  <h3 className="display mt-5 text-[2rem]">Thank you for the note.</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-ink-muted">
                    It is now at the top of the page and saved on this device. We read every review, and we are glad
                    you were here.
                  </p>
                  <div className="mt-5 flex gap-4">
                    <button type="button" onClick={() => setSubmitted(false)} className="text-[9px] font-semibold uppercase tracking-[0.16em] text-olive">Write another</button>
                    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink-muted">Back to the reviews</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="grid gap-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Your name"
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <SelectField
                      label="Which room?"
                      value={form.location}
                      onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
                    >
                      {locations.map((location) => (
                        <option key={location.slug} value={location.city}>{location.city}</option>
                      ))}
                    </SelectField>
                  </div>
                  <div>
                    <p className="field-label">Your rating</p>
                    <StarRating value={form.rating} onChange={(rating) => { setForm((current) => ({ ...current, rating })); setErrors((current) => ({ ...current, rating: '' })) }} size={22} />
                    {errors.rating && <p className="field-error" role="alert">{errors.rating}</p>}
                  </div>
                  <Field
                    label="Title"
                    value={form.title}
                    onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                    error={errors.title}
                    placeholder="The most considered meal of my year"
                  />
                  <TextAreaField
                    label="Your note"
                    rows={5}
                    value={form.body}
                    onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))}
                    error={errors.body}
                    placeholder="What do you remember?"
                    hint={`${form.body.length} characters`}
                  />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Month of visit"
                      type="month"
                      value={form.visit}
                      onChange={(event) => setForm((current) => ({ ...current, visit: event.target.value }))}
                    />
                    <Field
                      label="A dish you remember"
                      optional
                      value={form.dish}
                      onChange={(event) => setForm((current) => ({ ...current, dish: event.target.value }))}
                      placeholder="Oyster, sea buckthorn…"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
                    <p className="max-w-[260px] text-[9px] leading-relaxed text-ink-muted">
                      Reviews are stored on this device. Please do not include personal details.
                    </p>
                    <button type="submit" className="inline-flex items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive">
                      Publish review <PenLine size={12} strokeWidth={1.3} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
