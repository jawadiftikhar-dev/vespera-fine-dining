import { useState } from 'react'
import { cn } from '../../lib/format'
import { imageAssetUrl, images } from '../../lib/imageManifest'

interface ImgProps {
  name: string
  alt?: string
  className?: string
  imgClassName?: string
  sizes?: string
  priority?: boolean
  onLoad?: () => void
}

export function Img({ name, alt, className, imgClassName, sizes = '(max-width: 768px) 100vw, 50vw', priority, onLoad }: ImgProps) {
  const [loaded, setLoaded] = useState(false)
  const asset = images[name]
  if (!asset) {
    return <div className={cn('bg-stone', className)} aria-label={alt ?? 'Image unavailable'} role="img" />
  }
  const variants = asset.variants.length ? asset.variants : [{ w: asset.width, file: `${name}.webp` }]
  const srcSet = variants.map((v) => `${imageAssetUrl(v.file)} ${v.w}w`).join(', ')
  const fallback = variants.reduce((best, v) => (v.w > best.w && v.w <= 1100 ? v : best), variants[0])

  return (
    <div
      className={cn('relative overflow-hidden bg-stone', className)}
      style={{
        backgroundImage: `url(${asset.lqip})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <img
        src={imageAssetUrl(fallback.file)}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt ?? asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => {
          setLoaded(true)
          onLoad?.()
        }}
        className={cn(
          'h-full w-full object-cover',
          priority ? 'opacity-100' : 'transition-[opacity,transform] duration-700 ease-silk',
          loaded || priority ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  )
}
