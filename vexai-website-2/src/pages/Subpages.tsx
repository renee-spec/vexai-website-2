import { useEffect, type ReactNode } from 'react'
import Nav from '../sections/Nav'
import { Footer } from '../sections/Footer'
import { StickyPill } from '../sections/Chrome'
import { ServiceCards } from '../sections/Offers'
import SectionLink from '../components/SectionLink'
import { useSeo } from '../components/Seo'
import { useReveal } from '../hooks/useReveal'
import { useSwell } from '../hooks/useSwell'
import { useLang } from '../i18n'
import { about, blog, blogPosts, services, servicesOverview } from '../i18n/pages'

import { Link } from 'react-router'
import { homeHash, PAGES, path, seoLinks, SITE, type PageKey, type ServiceKey } from '../routes'
import { breadcrumbJsonLd, serviceJsonLd } from '../seo/jsonld'

type Crumb = { label: string; to?: string }

function usePage(key: PageKey, title: string, description: string, crumbs: Crumb[], jsonLd?: object) {
  const { lang } = useLang()
  useSeo({
    lang,
    title,
    description,
    ...seoLinks(key, lang),
    robots: PAGES[key].noindex ? 'noindex, follow' : undefined,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [...(jsonLd ? [jsonLd] : []), breadcrumbJsonLd(crumbs, SITE + PAGES[key][lang])],
    },
  })
  useReveal()
  useEffect(() => {
    const id = window.setTimeout(() => document.body.classList.add('go'), 80)
    return () => window.clearTimeout(id)
  }, [])
}

/** Breadcrumb trail for a page: Home / [Diensten /] page. */
function useCrumbs(key: PageKey, label: string): Crumb[] {
  const { lang, t } = useLang()
  const home = { label: t.page.home, to: path('home', lang) }
  if (key === 'services' || key === 'about' || key === 'blog') return [home, { label }]
  return [home, { label: t.nav.services, to: path('services', lang) }, { label }]
}

function Check() {
  return (
    <svg className="hl-icon" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 8.2 7.1 10.3 11 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Calm header band for every subpage: the atmosphere photo darkened and blurred,
 * breadcrumb, H1, short intro, a contact button and two short highlights.
 */
function PageHero({
  crumbs,
  h1,
  intro,
  highlights,
}: {
  crumbs: Crumb[]
  h1: string
  intro?: string
  highlights: string[]
}) {
  const { t, lang } = useLang()
  const swell = useSwell<HTMLAnchorElement>()
  return (
    <section className="hero page-hero" style={{ padding: 0 }}>
      <img className="bg" src="/img/atmos.webp" alt="" />
      <div className="hero-in">
        <nav className="crumbs" aria-label={t.page.crumbs}>
          <ol>
            {crumbs.map((c) => (
              <li key={c.label}>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{h1}</h1>
        {intro ? <p className="lead">{intro}</p> : null}
        <div className="page-hero-cta">
          <SectionLink className="btn btn-accent" to={homeHash(lang, 'contact')} onMouseMove={swell}>
            <span className="fill" aria-hidden="true" />
            {t.page.contact}
          </SectionLink>
          <ul className="hl">
            {highlights.map((h) => (
              <li key={h}>
                <Check />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Warm closing block on every subpage, button to the call-back form on the home page. */
function PageCta() {
  const { t, lang } = useLang()
  const swell = useSwell<HTMLAnchorElement>()
  return (
    <section className="page-cta">
      <div className="wrap page-cta-in rv">
        <h2>{t.page.ctaH2}</h2>
        <p>{t.page.ctaBody}</p>
        <SectionLink className="btn btn-accent" to={homeHash(lang, 'contact')} onMouseMove={swell}>
          <span className="fill" aria-hidden="true" />
          {t.page.cta}
        </SectionLink>
      </div>
    </section>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
      <StickyPill />
    </>
  )
}

export function ServicesPage() {
  const { lang, t } = useLang()
  const c = servicesOverview[lang]
  const crumbs = useCrumbs('services', t.nav.services)
  usePage('services', c.title, c.description, crumbs)
  return (
    <Shell>
      <PageHero crumbs={crumbs} h1={c.h1} intro={c.intro} highlights={c.highlights} />
      <section>
        <div className="wrap">
          <ServiceCards />
        </div>
      </section>
      <PageCta />
    </Shell>
  )
}

export function ServicePage({ k }: { k: ServiceKey }) {
  const { lang, t } = useLang()
  const s = services[lang][k]
  const crumbs = useCrumbs(k, s.name)
  usePage(k, s.title, s.description, crumbs, serviceJsonLd(k, lang))
  return (
    <Shell>
      <PageHero crumbs={crumbs} h1={s.h1} intro={s.intro} highlights={s.highlights} />
      {s.sections.map((sec) => (
        <section className="page-sec" key={sec.h2}>
          <div className="wrap">
            <h2 className="h2 rv">{sec.h2}</h2>
            {sec.kind === 'steps' ? (
              <ol className="steps">
                {sec.items.map((it, i) => (
                  <li className="rv" style={{ ['--rvd' as string]: `${i * 70}ms` }} key={it}>
                    <span className="step-n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <p>{it}</p>
                  </li>
                ))}
              </ol>
            ) : sec.kind === 'list' ? (
              <div className="rows">
                {sec.items.map((it, i) => (
                  <div className="row rv" style={{ ['--rvd' as string]: `${i * 70}ms` }} key={it.title}>
                    <h3>{it.title}</h3>
                    <p>{it.body}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="lead-sub rv page-text">{sec.body}</p>
            )}
          </div>
        </section>
      ))}

      <section className="page-sec">
        <div className="wrap">
          <div className="price-card rv">
            <div className="price-inc">
              <h2>{t.page.includes}</h2>
              <ul>
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="price-box">
              <h2>{t.page.price}</h2>
              <dl>
                {s.prices.map((p) => (
                  <div key={p.label}>
                    <dt>
                      {p.label}
                      {p.note ? <small>{p.note}</small> : null}
                    </dt>
                    <dd>
                      {p.price}
                      {p.cta ? (
                        <SectionLink className="price-cta" to={homeHash(lang, 'contact')}>
                          {p.cta} →
                        </SectionLink>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
              {s.notes.map((n) => (
                <p className="price-note" key={n}>
                  {n}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <PageCta />
    </Shell>
  )
}

export function AboutPage() {
  const { lang, t } = useLang()
  const a = about[lang]
  const crumbs = useCrumbs('about', t.nav.about)
  usePage('about', a.title, a.description, crumbs)
  return (
    <Shell>
      <PageHero crumbs={crumbs} h1={a.h1} intro={a.intro} highlights={a.highlights} />
      <section>
        <div className="wrap story">
          <div className="copy">
            <h2 className="h2 rv">{a.storyH2}</h2>
            {a.story.map((p, i) => (
              <p className="rv" style={{ ['--rvd' as string]: `${i * 80}ms` }} key={i}>
                {p}
              </p>
            ))}
          </div>
          <figure className="rv" style={{ ['--rvd' as string]: '120ms' }}>
            <div className="frame">
              <img src="/img/founder.webp" alt={a.alt} loading="lazy" />
            </div>
            <figcaption>{a.caption}</figcaption>
          </figure>
        </div>
      </section>
      <section className="page-sec">
        <div className="wrap">
          <h2 className="h2 rv">{a.howH2}</h2>
          <div className="rows">
            {a.how.map((it, i) => (
              <div className="row rv" style={{ ['--rvd' as string]: `${i * 70}ms` }} key={it.title}>
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PageCta />
    </Shell>
  )
}

export function BlogPage() {
  const { lang } = useLang()
  const b = blog[lang]
  const posts = blogPosts[lang]
  const crumbs = useCrumbs('blog', b.h1)
  usePage('blog', b.title, b.description, crumbs)
  return (
    <Shell>
      <PageHero crumbs={crumbs} h1={b.h1} intro={b.intro} highlights={b.highlights} />
      {posts.length ? (
        <section>
          <div className="wrap blog-list">
            {posts.map((p) => (
              <article className="card rv" key={p.slug}>
                <time dateTime={p.date}>{p.date}</time>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <PageCta />
    </Shell>
  )
}

