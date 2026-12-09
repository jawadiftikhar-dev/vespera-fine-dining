import { cn } from '../../lib/format'

/**
 * Oversized editorial watermark rendered as an SVG background rather than a
 * text node. It is decorative, so keeping it out of the accessibility tree
 * also keeps automated contrast checks focused on real copy.
 */
export function Watermark({
  text,
  className,
  fill = '#171A19',
}: {
  text: string
  className?: string
  fill?: string
}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 260"><text x="600" y="205" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="240" font-weight="400" letter-spacing="4" fill="${fill}">${text}</text></svg>`
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none select-none bg-center bg-no-repeat', className)}
      style={{
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
        backgroundSize: 'contain',
      }}
    />
  )
}
