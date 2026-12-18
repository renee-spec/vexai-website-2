import { translations, type Lang } from '../i18n/translations'
import { services } from '../i18n/pages'
import { PAGES, SERVICE_KEYS, type ServiceKey } from '../routes'

const SITE = 'https://vexai.nl'
const SOCIALS = [
  'https://www.instagram.com/reneederuijterr/',
  'https://www.linkedin.com/in/renee-de-ruijter-758788105/',
]

/**
 * Structured data for the homepage (NL or EN): WebSite, Organization + ProfessionalService (with the four
 * services as an offer catalog), Person and FAQPage. No reviews.
 */
export function homeJsonLd(lang: Lang) {
  const t = translations[lang]
  const pageUrl = lang === 'en' ? `${SITE}/en` : `${SITE}/`
  const svc = services[lang]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        name: 'Vexai',
        url: `${SITE}/`,
        inLanguage: ['nl', 'en'],
        description:
          lang === 'en'
            ? 'Vexai helps businesses in the Netherlands and worldwide with an AI scan, AI agents, AI automations and AI consultancy and workshops.'
            : 'Vexai helpt bedrijven in Nederland en wereldwijd met een AI-scan, AI agents, AI automatiseringen en AI consultancy en workshops.',
        publisher: { '@id': `${SITE}/#organization` },
      },
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE}/#organization`,
        name: 'Vexai',
        url: `${SITE}/`,
        logo: `${SITE}/icon-512.png`,
        image: `${SITE}/img/og.jpg`,
        email: 'afspraken@vexai.nl',
        telephone: '+31613264124',
        description:
          lang === 'en'
            ? 'Vexai helps businesses in the Netherlands and worldwide with four services: an AI scan, AI agents, AI automations and AI consultancy and workshops. An AI scan first shows where a business loses time, then Vexai builds what takes that work over.'
            : 'Vexai helpt bedrijven in Nederland en wereldwijd met vier diensten: een AI-scan, AI agents, AI automatiseringen en AI consultancy en workshops. Met een AI-scan kijken we eerst waar een bedrijf tijd verliest, daarna bouwt Vexai wat dat werk overneemt.',
        knowsAbout: ['AI agents', 'AI automation', 'AI consultancy', 'AI workshops'],
        priceRange: '€150 - €3.000',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Capelle aan den IJssel',
          addressCountry: 'NL',
        },
        areaServed: [
          { '@type': 'Country', name: 'Nederland' },
          { '@type': 'Place', name: lang === 'en' ? 'Worldwide' : 'Wereldwijd' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: lang === 'en' ? 'Vexai services' : 'Diensten van Vexai',
          itemListElement: SERVICE_KEYS.map((key) => ({
            '@type': 'Offer',
            url: SITE + PAGES[key][lang],
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: svc[key].fromPrice,
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
            itemOffered: {
              '@type': 'Service',
              '@id': `${SITE}${PAGES[key][lang]}#service`,
              name: svc[key].name,
              url: SITE + PAGES[key][lang],
            },
          })),
        },
        founder: { '@id': `${SITE}/#renee` },
        sameAs: SOCIALS,
      },
      {
        '@type': 'Person',
        '@id': `${SITE}/#renee`,
        name: 'Renee de Ruijter',
        jobTitle: lang === 'en' ? 'Founder of Vexai' : 'Oprichter van Vexai',
        image: `${SITE}/img/founder.webp`,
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
