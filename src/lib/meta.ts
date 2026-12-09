import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { repository } from '../data/site'

export const SITE_URL = repository.live.replace(/\/$/, '')

interface MetaOptions {
  image?: string
  type?: 'website' | 'article' | 'product'
  noindex?: boolean
  publishedTime?: string
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

export function usePageMeta(title: string, description: string, options: MetaOptions = {}) {
  const location = useLocation()

  useEffect(() => {
    const fullTitle = title === 'Vespera' ? 'Vespera · An evening, considered' : `${title} · Vespera`
    const canonical = `${SITE_URL}${location.pathname === '/' ? '/' : location.pathname}`
    const image = options.image
      ? options.image.startsWith('http')
        ? options.image
        : `${SITE_URL}${options.image}`
      : `${SITE_URL}/images/hero-fire-1100.webp`
    const type = options.type ?? 'website'

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', options.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    setCanonical(canonical)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:alt', title)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)
    if (options.publishedTime) {
      setMeta('property', 'article:published_time', options.publishedTime)
    }
  }, [title, description, location.pathname, options.image, options.type, options.noindex, options.publishedTime])
}
