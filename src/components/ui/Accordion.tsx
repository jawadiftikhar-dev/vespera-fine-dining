import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/format'

export function Accordion({
  question,
  children,
  number,
  defaultOpen = false,
  dark = false,
}: {
  question: string
  children: ReactNode
  number?: string
  defaultOpen?: boolean
  dark?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={cn('border-b', dark ? 'border-ivory/15' : 'border-ink/12')}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex w-full items-start justify-between gap-8 py-6 text-left"
      >
        <span className="flex items-baseline gap-4">
          {number && (
            <span className={cn('font-display text-sm italic', dark ? 'text-gold' : 'text-gold')}>{number}</span>
          )}
          <span className={cn('font-display text-xl leading-snug md:text-2xl', dark ? 'text-ivory' : 'text-ink')}>
            {question}
          </span>
        </span>
        <span
          className={cn(
            'mt-1 flex h-7 w-7 shrink-0 items-center justify-center border transition-all duration-500',
            open ? 'rotate-45 border-gold text-gold' : dark ? 'border-ivory/25 text-ivory/60' : 'border-ink/20 text-ink-muted',
          )}
          aria-hidden="true"
        >
          <Plus size={14} strokeWidth={1.2} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                'max-w-2xl pb-7 pl-0 text-[13.5px] leading-[1.85] md:pl-10',
                dark ? 'text-ivory/60' : 'text-ink-muted',
              )}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
