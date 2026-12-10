import { startTransition, useEffect, useState, type ReactNode } from 'react'

interface DeferredProps {
  children: ReactNode
  /** Fallback delay for browsers without requestIdleCallback. */
  delay?: number
}

/**
 * Mounts below-the-fold content once the browser is idle.
 * The update runs in a transition so React can time-slice the work
 * instead of blocking the main thread in one long task.
 */
export function Deferred({ children, delay = 200 }: DeferredProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let idleId: number | undefined
    let timerId: number | undefined

    const mount = () => startTransition(() => setReady(true))

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(mount, { timeout: 1200 })
    } else {
      timerId = window.setTimeout(mount, delay)
    }

    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId)
      }
      if (timerId !== undefined) window.clearTimeout(timerId)
    }
  }, [delay])

  return ready ? <>{children}</> : null
}
