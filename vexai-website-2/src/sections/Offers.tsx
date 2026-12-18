import { Link } from 'react-router'
import SplitChars from '../components/SplitChars'
import { useSwell } from '../hooks/useSwell'
import { useLang } from '../i18n'
import { services, SERVICE_ORDER } from '../i18n/pages'
import { path } from '../routes'

/** The four services as clickable cards (no prices: those live on the service pages). */
export function ServiceCards() {
  const swell = useSwell<HTMLAnchorElement>()
  const { t, lang } = useLang()
  const svc = services[lang]
  return (
    <div className="svc-grid">
      {SERVICE_ORDER.map((k, i) => (
        <Link
          className="card svc rv"
          style={{ ['--rvd' as string]: `${i * 70}ms` }}
          to={path(k, lang)}
          onMouseMove={swell}
          key={k}
        >
          <span className="swell" aria-hidden="true" />
          <span className="tag">0{i + 1}</span>
          <h3>{svc[k].name}</h3>
          <p>{svc[k].card}</p>
          <span className="svc-more" aria-hidden="true">
            {t.offers.more} →
          </span>
        </Link>
      ))}
    </div>
  )
}

export function Offers() {
  const { t, lang } = useLang()
  return (
    <section id="aanbod" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SplitChars as="h2" className="h2" text={t.offers.h2} />
        <p className="lead-sub rv">{t.offers.sub}</p>
        <ServiceCards />
        <p className="offers-all rv">
          <Link to={path('services', lang)}>{t.offers.all} →</Link>
        </p>
      </div>
    </section>
  )
}

export function Examples() {
  const { t } = useLang()
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SplitChars as="h2" className="h2" text={t.examples.h2} />
        <div className="ex-grid">
          {t.examples.items.map((x, i) => (
            <article className="ex rv" style={{ ['--rvd' as string]: `${i * 70}ms` }} key={x.title}>
              <h3>{x.title}</h3>
              <p>{x.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
