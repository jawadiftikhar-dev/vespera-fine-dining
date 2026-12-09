import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const initial = useRef(true)

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    const html = document.documentElement
    const previous = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    html.style.scrollBehavior = previous

    if (initial.current) {
      initial.current = false
      return
    }

    const timer = window.setTimeout(() => {
      document.getElementById('main')?.focus({ preventScroll: true })
    }, 420)

    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}
