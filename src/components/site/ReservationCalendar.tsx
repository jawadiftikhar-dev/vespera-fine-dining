import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, cn, dateKey } from '../../lib/format'
import { isClosedDay } from '../../lib/commerce'

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function sameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

function MonthGrid({
  month,
  value,
  onSelect,
  minDate,
  maxDate,
}: {
  month: Date
  value: string
  onSelect: (date: string) => void
  minDate: Date
  maxDate: Date
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const offset = (first.getDay() + 6) % 7
  const cells: (Date | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ]

  return (
    <div>
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="font-display text-2xl">
          {new Intl.DateTimeFormat('en-GB', { month: 'long' }).format(month)}
          <span className="ml-2 text-sm italic text-ink-muted">{month.getFullYear()}</span>
        </h3>
        {sameMonth(month, new Date()) && <span className="eyebrow text-gold">Current</span>}
      </div>
      <div className="grid grid-cols-7 gap-y-1.5">
        {weekdays.map((day, i) => (
          <div key={`${day}-${i}`} className="pb-2 text-center text-[9px] uppercase tracking-[0.16em] text-ink-muted">
            {day}
          </div>
        ))}
        {cells.map((date, index) => {
          if (!date) return <div key={`empty-${index}`} />
          const key = dateKey(date)
          const closed = isClosedDay(key)
          const past = date < minDate
          const beyond = date > maxDate
          const disabled = closed || past || beyond
          const selected = value === key
          return (
            <div key={key} className="flex justify-center">
              <button
                type="button"
                disabled={disabled}
                onClick={() => onSelect(key)}
                aria-pressed={selected}
                aria-label={`${new Intl.DateTimeFormat('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                }).format(date)}${closed ? ', closed' : ''}`}
                className={cn(
                  'flex h-9 w-9 items-center justify-center text-[12px] tabular-nums transition-all duration-300 md:h-10 md:w-10',
                  selected
                    ? 'bg-ink text-ivory'
                    : disabled
                      ? 'cursor-not-allowed text-ink/20 line-through decoration-ink/20'
                      : 'text-ink/75 hover:bg-gold/20 hover:text-ink',
                )}
              >
                {date.getDate()}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ReservationCalendar({
  value,
  onChange,
  branchName,
}: {
  value: string
  onChange: (date: string) => void
  branchName: string
}) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const maxDate = addDays(today, 60)
  const minView = new Date(today.getFullYear(), today.getMonth(), 1)
  const maxView = new Date(today.getFullYear(), today.getMonth() + 2, 1)
  const next = new Date(view.getFullYear(), view.getMonth() + 1, 1)

  const move = (direction: number) => {
    const target = new Date(view.getFullYear(), view.getMonth() + direction, 1)
    if (target < minView || target > maxView) return
    setView(target)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-6">
        <div className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
          {branchName} · tables open 60 days ahead
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={view <= minView}
            aria-label="Previous month"
            className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink-muted"
          >
            <ChevronLeft size={15} strokeWidth={1.3} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={view >= maxView}
            aria-label="Next month"
            className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink-muted"
          >
            <ChevronRight size={15} strokeWidth={1.3} />
          </button>
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        <MonthGrid month={view} value={value} onSelect={onChange} minDate={today} maxDate={maxDate} />
        <div className="hidden md:block">
          <MonthGrid month={next} value={value} onSelect={onChange} minDate={today} maxDate={maxDate} />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-4 text-[10px] text-ink-muted">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-ink" aria-hidden="true" /> Selected
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 border border-ink/25" aria-hidden="true" /> Available
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-ink/5" aria-hidden="true" /> Closed Sunday &amp; Monday
        </span>
      </div>
    </div>
  )
}
