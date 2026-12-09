import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn } from '../../lib/format'
import { Eyebrow, StarMark } from '../ui/Eyebrow'
import { ImageReveal, Reveal } from '../ui/Reveal'
import { Img } from '../ui/Img'

type Tone = 'ivory' | 'ink' | 'sage' | 'olive'
type Layout = 'split' | 'editorial' | 'centered'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  image?: string
  imageAlt?: string
  tone?: Tone
  layout?: Layout
  breadcrumb?: string
  meta?: { label: string; value: string }[]
  children?: ReactNode
  imageAspect?: string
  className?: string
}

const tones: Record<Tone, string> = {
  ivory: 'bg-ivory text-ink',
  ink: 'bg-ink text-ivory',
  sage: 'bg-[#DCE0D2] text-ink',
  olive: 'bg-olive text-ivory',
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  tone = 'ivory',
  layout = 'split',
  breadcrumb,
  meta,
  children,
  imageAspect = 'aspect-[4/5] md:aspect-[3/4]',
  className,
}: PageHeroProps) {
  const dark = tone === 'ink' || tone === 'olive'
  const content = (
    <>
      <div className="flex items-center gap-4">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <StarMark className={cn('h-3 w-3', dark ? 'text-gold' : 'text-gold')} />
      </div>
      <h1
        className={cn(
          'display mt-7 text-[clamp(3.2rem,7.5vw,7.2rem)]',
          layout === 'centered' && 'mx-auto max-w-4xl',
          layout === 'editorial' && 'max-w-5xl text-[clamp(3.5rem,9vw,9.5rem)]',
        )}
      >
        {title}
      </h1>
      {intro && (
        <div
          className={cn(
            'mt-8 max-w-xl text-[14px] leading-[1.9]',
            dark ? 'text-ivory/65' : 'text-ink-muted',
            layout === 'centered' && 'mx-auto',
          )}
        >
          {intro}
        </div>
      )}
      {children && <div className="mt-10">{children}</div>}
      {meta && (
        <dl className={cn('mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t pt-6 sm:grid-cols-3', dark ? 'border-ivory/15' : 'border-ink/15')}>
          {meta.map((item) => (
            <div key={item.label}>
              <dt className={cn('text-[9px] uppercase tracking-[0.22em]', dark ? 'text-ivory/60' : 'text-ink-muted')}>{item.label}</dt>
              <dd className="mt-1.5 font-display text-lg">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  )

  return (
    <header className={cn('relative overflow-hidden', tones[tone], className)}>
      <div className="container-editorial relative pb-16 pt-32 md:pb-24 md:pt-40">
        {breadcrumb && (
          <div className={cn('mb-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]', dark ? 'text-ivory/60' : 'text-ink-muted')}>
            <Link to="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className={dark ? 'text-ivory/70' : 'text-ink/70'}>{breadcrumb}</span>
          </div>
        )}

        {layout === 'split' && image ? (
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>{content}</Reveal>
            </div>
            <div className="lg:col-span-5">
              <ImageReveal delay={0.12} className={cn('relative mx-auto w-full max-w-[540px] lg:max-w-none', imageAspect)}>
                <Img name={image} alt={imageAlt} className="h-full w-full" sizes="(max-width: 1024px) 100vw, 40vw" priority />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ivory/90 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-ink">
                  <span className="h-1 w-1 bg-gold" aria-hidden="true" />
                  Vespera · Est. 2016
                </div>
              </ImageReveal>
            </div>
          </div>
        ) : layout === 'centered' ? (
          <div className="text-center">
            <Reveal>
              <div className="flex justify-center">{content}</div>
            </Reveal>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <Reveal>{content}</Reveal>
            </div>
            {image && (
              <div className="lg:col-span-3 lg:pt-20">
                <ImageReveal delay={0.15} className={cn('mx-auto w-full max-w-[520px] lg:max-w-none', imageAspect)}>
                  <Img name={image} alt={imageAlt} className="h-full w-full" sizes="(max-width: 1024px) 100vw, 25vw" />
                </ImageReveal>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
