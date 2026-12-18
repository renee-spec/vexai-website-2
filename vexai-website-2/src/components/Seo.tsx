import { createContext, useContext, useEffect } from 'react'
import type { Lang } from '../i18n/translations'

export interface SeoOptions {
  lang: Lang
  title: string
  description: string
  canonical: string
  alternates: { nl: string; en: string; xDefault: string }
  /** e.g. 'noindex, follow' */
  robots?: string
  /** structured data, written into the static HTML by the prerender step */
  jsonLd?: object
}

/**
 * During prerendering (entry-server) a sink is provided: useSeo pushes the page's
 * SEO data into it, so the static HTML gets the same title/meta/canonical as the app.
 * In the browser there is no sink and the effect below updates <head> on navigation.
 */
export const SeoSink = createContext<SeoOptions[] | null>(null)

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`
  let el = document.head.querySelector<HTMLLinkElement>(sel)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Sets html lang, title, meta/og description and canonical + hreflang links per route. */
export function useSeo(opts: SeoOptions) {
  const sink = useContext(SeoSink)
  if (sink) sink.push(opts)
  const { lang, title, description, canonical, alternates, robots } = opts
  useEffect(() => {
    const robotsEl = document.head.querySelector('meta[name="robots"]')
    if (robots) upsertMeta('name', 'robots', robots)
    else robotsEl?.remove()
    document.documentElement.lang = lang
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'nl_NL')
    upsertLink('canonical', canonical)
    upsertLink('alternate', alternates.nl, 'nl')
    upsertLink('alternate', alternates.en, 'en')
    upsertLink('alternate', alternates.xDefault, 'x-default')
  })
}
