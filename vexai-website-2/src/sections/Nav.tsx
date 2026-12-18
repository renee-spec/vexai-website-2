import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useSwell } from '../hooks/useSwell'
import { useLang } from '../i18n'
import { services, SERVICE_ORDER } from '../i18n/pages'
import { counterpart, homeHash, path } from '../routes'
import SectionLink from '../components/SectionLink'

/** Same page in the other language: router links, real URLs, no JS text swapping. */
export function LangSwitch() {
  const { lang, t } = useLang()
  const { pathname } = useLocation()
  const paths = counterpart(pathname)
  return (
    <div className="lang-switch" role="group" aria-label={t.nav.langLabel}>
      <Link to={paths.nl} hrefLang="nl" aria-current={lang === 'nl' ? 'page' : undefined}>
        NL
      </Link>
      <Link to={paths.en} hrefLang="en" aria-current={lang === 'en' ? 'page' : undefined}>
        EN
      </Link>
    </div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { t, lang } = useLang()
  const close = () => setOpen(false)
  const svc = services[lang]

  return (
    <>
      <header className="nav rv" style={{ ['--rvd' as string]: '500ms' }}>
        <Link className="nav-logo" to={path('home', lang)} aria-label={t.nav.top}>
          <span className="nav-mark" aria-hidden="true" />
          VEXAI
        </Link>
        <nav className="nav-links" aria-label={t.nav.menu}>
          <div className="nav-drop">
            <Link to={path('services', lang)} aria-haspopup="true">
              {t.nav.services}
              <svg className="nav-caret" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </Link>
            <div className="nav-drop-panel">
              {SERVICE_ORDER.map((k) => (
                <Link key={k} to={path(k, lang)}>
                  {svc[k].name}
                </Link>
              ))}
            </div>
          </div>
          <Link to={path('about', lang)}>{t.nav.about}</Link>
          <SectionLink to={homeHash(lang, 'faq')}>{t.nav.faq}</SectionLink>
          <SectionLink to={homeHash(lang, 'contact')}>{t.nav.contact}</SectionLink>
        </nav>
        <div className="nav-right">
          <LangSwitch />
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`nav-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <Link to={path('services', lang)} onClick={close}>
          {t.nav.services}
        </Link>
        <div className="nav-panel-sub">
          {SERVICE_ORDER.map((k) => (
            <Link key={k} to={path(k, lang)} onClick={close}>
              {svc[k].name}
            </Link>
          ))}
        </div>
        <Link to={path('about', lang)} onClick={close}>
          {t.nav.about}
        </Link>
        <SectionLink to={homeHash(lang, 'faq')} onClick={close}>
          {t.nav.faq}
        </SectionLink>
        <SectionLink to={homeHash(lang, 'contact')} onClick={close}>
          {t.nav.contact}
        </SectionLink>
      </div>
    </>
  )
}

export function Hero() {
  const swell = useSwell<HTMLAnchorElement>()
  const { t } = useLang()
  return (
    <section className="hero" id="top" style={{ padding: 0 }}>
      <img className="bg" src="/img/atmos.webp" alt="" fetchPriority="high" />
      <div className="hero-in">
        <h1>{t.hero.h1}</h1>
        <p className="lead">{t.hero.lead}</p>
        <a className="btn btn-light" href="#contact" onMouseMove={swell}>
          <span className="fill" aria-hidden="true" />
          {t.hero.cta}
        </a>
      </div>
    </section>
  )
}
