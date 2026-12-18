import { Link } from 'react-router'
import SplitChars from '../components/SplitChars'
import SectionLink from '../components/SectionLink'
import { useSwell } from '../hooks/useSwell'
import { useLang } from '../i18n'
import { homeHash, path } from '../routes'

export function FinalCta() {
  const swell = useSwell<HTMLAnchorElement>()
  const { t, lang } = useLang()
  return (
    <section className="final" id="roadmap" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <SplitChars as="h2" text={t.final.text} className="" />
      <SectionLink className="btn btn-accent rv" to={homeHash(lang, 'contact')} onMouseMove={swell}>
        <span className="fill" aria-hidden="true" />
        {t.final.cta}
      </SectionLink>
    </section>
  )
}

export function Footer({ onCookies }: { onCookies?: () => void }) {
  const { t, lang } = useLang()
  return (
    <footer>
      <div className="foot-row">
        <div className="foot-company">
          <strong>Vexai</strong>
          <span>{t.footer.place}</span>
          <span>{t.footer.area}</span>
          <span>
            {t.footer.kvk} · {t.footer.vat}
          </span>
        </div>
        <nav aria-label={t.footer.aria}>
          <a href="mailto:afspraken@vexai.nl">afspraken@vexai.nl</a>
          <a href="tel:+31613264124">+31 6 13264124</a>
          <a href="https://www.instagram.com/reneederuijterr/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/renee-de-ruijter-758788105/" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link to={path('blog', lang)}>{t.footer.blog}</Link>
          <SectionLink to={homeHash(lang, 'contact')}>{t.footer.contact}</SectionLink>
          <Link to={path('terms', lang)}>{t.footer.terms}</Link>
          <Link to={path('privacy', lang)}>{t.footer.privacy}</Link>
        </nav>
      </div>
      <div className="foot-sub">
        <p className="foot-legal">{t.footer.built}</p>
        {onCookies ? <button onClick={onCookies}>{t.footer.cookies}</button> : null}
      </div>
    </footer>
  )
}
