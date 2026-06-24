import { siteConfig } from '../data/site.js'

export function setSeo({ title, description, image, url } = {}) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const pageDescription = description || siteConfig.description

  document.title = pageTitle
  setMeta('description', pageDescription)
  setMeta('og:title', pageTitle, 'property')
  setMeta('og:description', pageDescription, 'property')
  setMeta('og:type', 'website', 'property')
  setMeta('twitter:card', 'summary_large_image')

  if (image) {
    setMeta('og:image', image, 'property')
    setMeta('twitter:image', image)
  }

  if (url) {
    setMeta('og:url', url, 'property')
  }
}

function setMeta(name, content, attribute = 'name') {
  let tag = document.head.querySelector(`meta[${attribute}="${name}"]`)

  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, name)
    document.head.appendChild(tag)
  }

  tag.setAttribute('content', content)
}
