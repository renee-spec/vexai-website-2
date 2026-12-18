import type { Lang } from './i18n/translations'

export const SITE = 'https://vexai.nl'

export type PageKey =
  | 'home'
  | 'services'
  | 'aiScan'
  | 'aiAgents'
  | 'aiAutomations'
  | 'aiConsultancy'
  | 'about'
  | 'blog'
  | 'terms'
  | 'privacy'

/** One table for every page: NL and EN paths. Used by the router, the menu, the language switch and the prerender step. */
export const PAGES: Record<PageKey, { nl: string; en: string; noindex?: boolean }> = {
  home: { nl: '/', en: '/en' },
  services: { nl: '/diensten', en: '/en/services' },
  aiScan: { nl: '/ai-scan', en: '/en/ai-scan' },
  aiAgents: { nl: '/ai-agents', en: '/en/ai-agents' },
  aiAutomations: { nl: '/ai-automatiseringen', en: '/en/ai-automations' },
  aiConsultancy: { nl: '/ai-consultancy', en: '/en/ai-consultancy' },
  about: { nl: '/over-ons', en: '/en/about' },
  // noindex as long as there are no articles yet
  blog: { nl: '/blog', en: '/en/blog', noindex: true },
  terms: { nl: '/voorwaarden', en: '/en/terms' },
  privacy: { nl: '/privacy', en: '/en/privacy' },
}

export const SERVICE_KEYS = ['aiScan', 'aiAgents', 'aiAutomations', 'aiConsultancy'] as const
export type ServiceKey = (typeof SERVICE_KEYS)[number]

export const path = (key: PageKey, lang: Lang) => PAGES[key][lang]

/** Same page in the other language, or that language's home page. */
export function counterpart(pathname: string): { nl: string; en: string } {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  for (const p of Object.values(PAGES)) if (p.nl === clean || p.en === clean) return p
  return PAGES.home
}

export function seoLinks(key: PageKey, lang: Lang) {
  const p = PAGES[key]
  return {
    canonical: SITE + p[lang],
    alternates: { nl: SITE + p.nl, en: SITE + p.en, xDefault: SITE + p.nl },
  }
}

/** Hash target on the home page of a language, e.g. "/#contact" or "/en#contact". */
export const homeHash = (lang: Lang, id: string) => `${PAGES.home[lang]}#${id}`
