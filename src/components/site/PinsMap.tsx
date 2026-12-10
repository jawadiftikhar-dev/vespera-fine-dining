import { useState } from 'react'
import { Link } from 'react-router-dom'
import { locations } from '../../data/locations'
import { cn } from '../../lib/format'
import { StarMark } from '../ui/Eyebrow'

export function PinsMap({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className={cn('relative overflow-hidden bg-[#D9DECF]', className)}>
      <svg viewBox="0 0 800 560" className="h-full w-full" role="img" aria-label="An illustrated map of Vespera's three Nordic locations">
        <rect width="800" height="560" fill="#D9DECF" />
        <g opacity="0.35" stroke="#9EA88E" strokeWidth="0.7" fill="none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M0 ${70 + i * 85} Q 200 ${40 + i * 85} 400 ${80 + i * 85} T 800 ${60 + i * 85}`} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${80 + i * 160} 0 L${40 + i * 160} 560`} />
          ))}
        </g>
        <path
          d="M120 0 C160 60 150 110 210 150 C260 185 270 240 250 300 C230 360 280 400 260 470 C245 520 285 545 310 560 L0 560 L0 0 Z"
          fill="#E9E5D9"
          stroke="#A9B19A"
          strokeWidth="1"
        />
        <path
          d="M560 0 C600 40 660 60 680 100 C700 145 760 165 800 150 L800 0 Z"
          fill="#E9E5D9"
          stroke="#A9B19A"
          strokeWidth="1"
        />
        <path
          d="M800 300 C740 300 700 340 690 380 C680 430 710 470 760 500 L800 510 Z"
          fill="#E9E5D9"
          stroke="#A9B19A"
          strokeWidth="1"
        />
        <g fill="none" stroke="#A9B19A" strokeWidth="0.8" opacity="0.8">
          <ellipse cx="390" cy="180" rx="55" ry="26" />
          <ellipse cx="390" cy="180" rx="90" ry="44" />
          <ellipse cx="450" cy="390" rx="70" ry="34" />
          <ellipse cx="450" cy="390" rx="110" ry="52" />
          <ellipse cx="170" cy="430" rx="45" ry="22" />
        </g>
        <text x="330" y="255" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="4" fill="#7A8570" style={{ textTransform: 'uppercase' }}>
          THE BALTIC
        </text>
        <text x="565" y="455" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="4" fill="#7A8570">
          THE NORTH SEA
        </text>
        <g stroke="#41483A" strokeWidth="1" opacity="0.4">
          <line x1="700" y1="60" x2="700" y2="92" />
          <path d="M695 68 L700 58 L705 68 Z" fill="#41483A" />
        </g>
        <text x="697" y="108" fontFamily="Manrope, sans-serif" fontSize="8" letterSpacing="2" fill="#41483A" opacity="0.6">
          N
        </text>
        <path d="M580 200 C620 230 650 260 680 300" stroke="#B69A65" strokeWidth="0.8" strokeDasharray="2 5" fill="none" />
        <path d="M500 340 C560 320 620 300 700 310" stroke="#B69A65" strokeWidth="0.8" strokeDasharray="2 5" fill="none" />
      </svg>

      {locations.map((location) => (
        <Link
          key={location.slug}
          to={`/locations/${location.slug}`}
          className="group absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${location.map.x * 0.85}%`, top: `${location.map.y * 0.85}%` }}
          onMouseEnter={() => setActive(location.slug)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(location.slug)}
          onBlur={() => setActive(null)}
          data-cursor-label="Visit"
          aria-label={`Visit Vespera ${location.city}`}
        >
          <span className="relative flex h-12 w-12 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-olive/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute h-7 w-7 rounded-full bg-gold/20 animate-breathe" aria-hidden="true" />
            <span className="relative flex h-3 w-3 items-center justify-center rounded-full border-2 border-ivory bg-olive shadow-sm transition-transform duration-500 group-hover:scale-125">
              <StarMark className="h-1.5 w-1.5 text-gold" />
            </span>
          </span>
          <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.2em] text-olive">
            {location.city}
          </span>
          <span
            className={cn(
              'pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-48 -translate-x-1/2 bg-ivory p-4 text-left opacity-0 shadow-sm transition-all duration-300',
              active === location.slug && 'opacity-100',
            )}
          >
            <span className="block font-display text-lg leading-none text-ink">{location.city}</span>
            <span className="mt-1.5 block text-[9px] uppercase tracking-[0.18em] text-ink-muted">{location.address}</span>
            <span className="mt-2 flex items-center gap-1 text-[9px] uppercase tracking-[0.16em] text-olive">
              View the room <span aria-hidden="true">→</span>
            </span>
          </span>
        </Link>
      ))}

      <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-olive">
        <span className="h-px w-8 bg-olive/30" aria-hidden="true" />
        Illustration, not to scale
      </div>
      <div className="absolute bottom-5 right-5 text-[8px] uppercase tracking-[0.2em] text-olive">
        55°40′N · 12°34′E
      </div>
    </div>
  )
}
