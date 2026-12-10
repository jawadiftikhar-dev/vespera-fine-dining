import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/format'

const STAR =
  'M12 2.2c.55 5.45 3.9 8.8 9.35 9.35-5.45.55-8.8 3.9-9.35 9.35-.55-5.45-3.9-8.8-9.35-9.35C8.1 11 11.45 7.65 12 2.2Z'

export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const [textMode, setTextMode] = useState(false)
  const [pressing, setPressing] = useState(false)
  const [clicks, setClicks] = useState(0)
  const state = useRef({ visible: false, hovering: false, text: false, label: '' })

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('custom-cursor')

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)

      const raw = event.target as HTMLElement | null
      const isText = Boolean(raw?.closest('input, textarea, select, [contenteditable="true"]'))
      const target = raw?.closest<HTMLElement>('a, button, [role="button"], [data-cursor]') ?? null
      const next = {
        visible: !isText,
        text: isText,
        hovering: Boolean(target),
        label: target?.getAttribute('data-cursor-label') ?? '',
      }

      if (state.current.text !== next.text) setTextMode(next.text)
      if (state.current.visible !== next.visible) setVisible(next.visible)
      if (state.current.hovering !== next.hovering) setHovering(next.hovering)
      if (state.current.label !== next.label) setLabel(next.label)
      state.current = next
    }

    const onEnter = () => setVisible(true)
    const onLeave = () => setVisible(false)
    const onDown = () => {
      setPressing(true)
      setClicks((value) => value + 1)
    }
    const onUp = () => setPressing(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[400] overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute h-1 w-1 rounded-full bg-gold shadow-[0_0_0_1px_rgba(23,26,25,0.55)]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !textMode ? (hovering ? 0.65 : 1) : 0, scale: hovering ? 0.75 : 1 }}
        transition={{ duration: 0.18 }}
      />

      <motion.div
        className="absolute flex h-14 w-14 items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && !textMode ? 1 : 0,
          scale: pressing ? 0.82 : hovering ? 1.16 : 1,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="absolute inset-0 rounded-full bg-gold/[0.035]" />

        <svg
          viewBox="0 0 56 56"
          className="cursor-orbit absolute inset-0 h-full w-full origin-center"
          style={{
            animationDuration: hovering ? '4.5s' : '14s',
            filter: 'drop-shadow(0 0 2px rgba(23, 26, 25, 0.55))',
          }}
        >
          <path d="M28 3.2 A24.8 24.8 0 0 1 52.8 28" fill="none" stroke="#B69A65" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M28 52.8 A24.8 24.8 0 0 1 3.2 28" fill="none" stroke="#B69A65" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="52.8" cy="28" r="1.15" fill="#B69A65" />
          <circle cx="3.2" cy="28" r="1.15" fill="#B69A65" />
        </svg>

        <motion.svg
          viewBox="0 0 24 24"
          className="relative h-[9px] w-[9px] text-gold"
          animate={{ rotate: hovering ? 45 : 0, scale: hovering ? 1.35 : 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d={STAR} fill="currentColor" />
        </motion.svg>

        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className={cn(
                'absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap bg-ink px-2.5 py-1.5',
                'text-[7px] font-semibold uppercase tracking-[0.22em] text-ivory',
              )}
            >
              <span className="mr-1.5 inline-block h-1 w-1 bg-gold align-middle" />
              {label}
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {clicks > 0 && (
            <motion.span
              key={clicks}
              initial={{ opacity: 0.55, scale: 0.4 }}
              animate={{ opacity: 0, scale: 1.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="absolute inset-2 rounded-full border border-gold"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
