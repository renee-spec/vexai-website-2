import { Link } from 'react-router'
import SplitChars from '../components/SplitChars'
import { path } from '../routes'
import { useLang } from '../i18n'

export function Founder() {
  const { t, lang } = useLang()
  return (
    <section id="over-ons">
      <div className="wrap teaser">
        <figure className="rv">
          <div className="frame">
            <img src="/img/founder.webp" alt={t.founder.alt} loading="lazy" />
          </div>
        </figure>
        <div className="copy">
          <SplitChars as="h2" className="h2" text={t.founder.h2} />
          <p className="rv">{t.founder.body}</p>
          <p className="rv">
            <Link className="teaser-link" to={path('about', lang)}>
              {t.founder.link} →
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Pillars() {
  const { t } = useLang()
  return (
    <section id="aanpak" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SplitChars as="h2" className="h2" text={t.pillars.h2} />
        <p className="lead-sub rv">{t.pillars.sub}</p>
        <div className="rows">
          {t.pillars.items.map((p, i) => (
            <div className="row rv" style={{ ['--rvd' as string]: `${i * 70}ms` }} key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Objections() {
  const { t } = useLang()
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap objections">
        <SplitChars as="h2" className="h2" text={t.objections.h2} />
        <div className="list">
          {t.objections.items.map((o, i) => (
            <div className="objection rv" style={{ ['--rvd' as string]: `${i * 80}ms` }} key={o.q}>
              <h3>{o.q}</h3>
              <p>{o.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
