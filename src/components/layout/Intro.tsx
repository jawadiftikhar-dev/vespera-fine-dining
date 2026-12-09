import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { STAR_MARK_PATH } from '../../lib/marks'
import { STORAGE_KEYS } from '../../lib/storage'

export function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.sessionStorage.getItem(STORAGE_KEYS.intro)
  })

  useEffect(() => {
    if (!show) return
    if (reduce) {
      setShow(false)
      return
    }
    window.sessionStorage.setItem(STORAGE_KEYS.intro, '1')
    const timer = window.setTimeout(() => setShow(false), 900)
    return () => window.clearTimeout(timer)
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[500] flex flex-col items-center justify-center bg-ink text-ivory"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex items-center gap-3"
          >
            <svg viewBox="0 0 24 24" className="h-3 w-3 text-gold">
              <path d={STAR_MARK_PATH} fill="currentColor" />
            </svg>
            <span className="text-[10px] uppercase tracking-[0.42em] text-ivory/65">Copenhagen</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.35em' }}
            animate={{ opacity: 1, letterSpacing: '0.22em' }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[clamp(2.2rem,6vw,4rem)]"
          >
            VESPERA
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="mt-6 h-px w-40 origin-left bg-gold/70"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-5 text-[8px] uppercase tracking-[0.34em] text-ivory/60"
          >
            An evening, considered
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
