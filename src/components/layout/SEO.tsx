import { useEffect } from 'react'
import { siteConfig } from '../../data/site'

interface SEOProps {
  title?: string
  description?: string
}

export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    const pageTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.baseline}`
    const pageDescription = description ?? siteConfig.hero.description

    document.title = pageTitle

    updateMeta('description', pageDescription)
    updateMeta('og:title', pageTitle)
    updateMeta('og:description', pageDescription)
  }, [title, description])

  return null
}

function updateMeta(name: string, content: string) {
  const selector = name.startsWith('og:') ? `meta[property="${name}"]` : `meta[name="${name}"]`
  let element = document.head.querySelector(selector) as HTMLMetaElement | null

  if (!element) {
    element = document.createElement('meta')
    if (name.startsWith('og:')) {
      element.setAttribute('property', name)
    } else {
      element.setAttribute('name', name)
    }
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}
