import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { cn } from '../../lib/format'

export function ToastHost() {
  const { toasts, dismissToast } = useStore()

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[300] flex flex-col items-end gap-2 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[360px]"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'pointer-events-auto flex w-full items-start gap-3 border bg-ink px-4 py-3.5 text-ivory shadow-lg',
              toast.type === 'error' ? 'border-[#b46a58]/60' : 'border-ivory/10',
            )}
            role={toast.type === 'error' ? 'alert' : 'status'}
          >
            <span
              className={cn(
                'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                toast.type === 'error' ? 'bg-[#b46a58] text-ivory' : 'bg-gold text-ink',
              )}
              aria-hidden="true"
            >
              {toast.type === 'error' ? <Info size={10} /> : <Check size={10} strokeWidth={2.4} />}
            </span>
            <p className="flex-1 text-[12px] leading-relaxed text-ivory/85">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="mt-0.5 text-ivory/60 transition-colors hover:text-ivory"
            >
              <X size={13} strokeWidth={1.4} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
