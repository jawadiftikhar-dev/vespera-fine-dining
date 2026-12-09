import type { BranchLocation } from '../../types'

export function RoomMap({ location }: { location: BranchLocation }) {
  const { lat, lng } = location.map
  const d = 0.006
  const bbox = `${lng - d},${lat - d / 2},${lng + d},${lat + d / 2}`
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`
  const external = `https://www.google.com/maps/search/?api=1&query=Vespera+${encodeURIComponent(location.city)}`

  return (
    <div className="relative border border-ink/10">
      <iframe
        title={`Map showing ${location.name}`}
        src={src}
        loading="lazy"
        className="h-[360px] w-full grayscale-[0.25] sepia-[0.18] saturate-[0.75] md:h-[440px]"
        style={{ border: 0 }}
      />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/5" aria-hidden="true" />
      <div className="absolute left-4 top-4 bg-ivory/95 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-ink">
        {location.address} · {location.city}
      </div>
      <a
        href={external}
        target="_blank"
        rel="noreferrer noopener"
        className="absolute bottom-4 right-4 border border-ink/20 bg-ivory px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
      >
        Open in maps ↗
      </a>
    </div>
  )
}
