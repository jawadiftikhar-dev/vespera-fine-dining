import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/format'
import { isEmail } from '../../lib/validation'
import { useStore } from '../../context/StoreContext'

export function Newsletter({ dark = false, id = 'newsletter' }: { dark?: boolean; id?: string }) {
  const { subscribe, notify } = useStore()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [message, setMessage] = useState('')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!isEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    const result = subscribe(email)
    setDone(true)
    setMessage(result.message)
    notify(result.message)
    setEmail('')
  }

  return (
    <div className="w-full">
      {done ? (
        <div
          className={cn(
            'flex items-start gap-4 border-t pt-5',
            dark ? 'border-ivory/20 text-ivory' : 'border-ink/20 text-ink',
          )}
          role="status"
        >
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
          <div>
            <p className="font-display text-xl italic">{message}</p>
            <button
              type="button"
              onClick={() => setDone(false)}
              className={cn('mt-2 text-[10px] uppercase tracking-[0.2em] opacity-60 hover:opacity-100', dark && 'text-ivory')}
            >
              Add another address
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <div
            className={cn(
              'flex items-center border-b pb-2 transition-colors',
              error
                ? 'border-[#b46a58]'
                : dark
                  ? 'border-ivory/30 focus-within:border-gold'
                  : 'border-ink/25 focus-within:border-gold',
            )}
          >
            <input
              id={`${id}-email`}
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (error) setError('')
              }}
              placeholder="Your email address"
              autoComplete="email"
              className={cn(
                'w-full border-0 bg-transparent py-2 text-[13px] outline-none placeholder:text-current/40',
                dark ? 'text-ivory placeholder:text-ivory/60' : 'text-ink placeholder:text-ink-muted',
              )}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : `${id}-hint`}
            />
            <button
              type="submit"
              aria-label="Subscribe to the letter"
              className={cn(
                'ml-3 flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-500',
                dark
                  ? 'border-ivory/30 text-ivory hover:border-gold hover:bg-gold hover:text-ink'
                  : 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
              )}
            >
              <ArrowRight size={15} strokeWidth={1.3} />
            </button>
          </div>
          {error ? (
            <p id={`${id}-error`} className="mt-2 text-[11px] text-[#b46a58]" role="alert">
              {error}
            </p>
          ) : (
            <p id={`${id}-hint`} className={cn('mt-2 text-[10px] tracking-wide', dark ? 'text-ivory/60' : 'text-ink-muted')}>
              A letter from the kitchen, a few times a year. No noise.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
