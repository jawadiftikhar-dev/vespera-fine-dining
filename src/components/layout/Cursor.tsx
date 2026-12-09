import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 220, damping: 28, mass: 0.45 })
  const ringY = useSpring(y, { stiffness: 220, damping: 28, mass: 0.45 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduce) return
    setEnabled(true)
    document.documentElement.classList.add('custom-cursor')

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('a, button, [role="button"], [data-cursor]')
      if (target) {
        setHovering(true)
        setLabel(target.getAttribute('data-cursor-label') ?? '')
      } else {
        setHovering(false)
        setLabel('')
      }
    }
    const onLeave = () => setVisible(false)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('custom-cursor')
    }
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[400]" aria-hidden="true">
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-gold"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !hovering ? 1 : 0, scale: hovering ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="absolute flex items-center justify-center rounded-full border border-gold/80"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? (label ? 76 : 48) : 34,
          height: hovering ? (label ? 76 : 48) : 34,
          opacity: visible ? 1 : 0,
          backgroundColor: hovering ? 'rgba(182, 154, 101, 0.12)' : 'rgba(182, 154, 101, 0)',
          borderColor: hovering ? 'rgba(182, 154, 101, 1)' : 'rgba(182, 154, 101, 0.55)',
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {label && (
          <span className="text-center text-[7px] font-semibold uppercase leading-tight tracking-[0.16em] text-gold">{label}</span>
        )}
      </motion.div>
    </div>
  )
}
