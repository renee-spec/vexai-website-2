import { translations, type Lang } from '../i18n/translations'
import { services } from '../i18n/pages'
import { PAGES, type ServiceKey } from '../routes'

const SITE = 'https://vexai.nl'
const SOCIALS = [
  'https://www.instagram.com/reneederuijterr/',
  'https://www.linkedin.com/in/renee-de-ruijter-758788105/',
]

/** Structured data for the homepage (NL or EN): Organization, Person and FAQPage. No prices, no reviews. */
export function homeJsonLd(lang: Lang) {
  const t = translations[lang]
  const pageUrl = lang === 'en' ? `${SITE}/en` : `${SITE}/`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'Vexai',
        url: `${SITE}/`,
        logo: `${SITE}/icon-512.png`,
        image: `${SITE}/img/og.jpg`,
        email: 'afspraken@vexai.nl',
        telephone: '+31613264124',
        description:
          lang === 'en'
            ? 'Vexai first looks at where a business loses time with an AI scan, then builds AI agents and automations that take over that work.'
            : 'Vexai kijkt met een AI-scan eerst waar een bedrijf tijd verliest en bouwt daarna AI agents en automatiseringen die dat werk overnemen.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Capelle aan den IJssel',
          addressCountry: 'NL',
        },
        areaServed: { '@type': 'Country', name: 'Nederland' },
        founder: { '@id': `${SITE}/#renee` },
        sameAs: SOCIALS,
      },
      {
        '@type': 'Person',
        '@id': `${SITE}/#renee`,
        name: 'Renee de Ruijter',
        jobTitle: lang === 'en' ? 'Founder of Vexai' : 'Oprichter van Vexai',
        image: `${SITE}/img/founder.jpg`,
        worksFor: { '@id': `${SITE}/#organization` },
        sameAs: SOCIALS,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: lang,
        mainEntity: t.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

/** Service structured data for a service page. Prices excl. VAT, "from" price as the minimum. */
export function serviceJsonLd(key: ServiceKey, lang: Lang) {
  const s = services[lang][key]
  const url = SITE + PAGES[key][lang]
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url,
    inLanguage: lang,
    provider: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Vexai',
      url: `${SITE}/`,
    },
    areaServed: [
      { '@type': 'Country', name: 'Nederland' },
      { '@type': 'Place', name: lang === 'en' ? 'Worldwide' : 'Wereldwijd' },
    ],
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: s.fromPrice,
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    },
  }
}

/** BreadcrumbList for a subpage; the last crumb is the page itself. */
export function breadcrumbJsonLd(crumbs: { label: string; to?: string }[], pageUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: c.to ? SITE + (c.to === '/' ? '/' : c.to) : pageUrl,
    })),
  }
}
