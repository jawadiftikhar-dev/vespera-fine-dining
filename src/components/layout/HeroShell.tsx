import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * The home hero lives in index.html so it can paint before React.
 * This keeps it visible only on the home route, including client-side navigation.
 */
export function HeroShell() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('not-home', pathname !== '/')
  }, [pathname])

  return null
}
