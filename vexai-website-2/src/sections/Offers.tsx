import SplitChars from '../components/SplitChars'
import { useSwell } from '../hooks/useSwell'
import { useLang } from '../i18n'

export function Offers() {
  const swell = useSwell<HTMLAnchorElement>()
  const { t } = useLang()
  const o = t.offers
  return (
    <section id="aanbod" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SplitChars as="h2" className="h2" text={o.h2} />
        <p className="lead-sub rv">{o.sub}</p>

        <div className="offers">
          <a className="card big rv" href="#contact" onMouseMove={swell}>
            <span className="swell" aria-hidden="true" />
            <div>
              <span className="tag">{o.scan.tag}</span>
              <h3>{o.scan.h3}</h3>
              <p>{o.scan.body}</p>
            </div>
          </a>

          <a className="card big rv" style={{ ['--rvd' as string]: '90ms' }} href="#contact" onMouseMove={swell}>
            <span className="swell" aria-hidden="true" />
            <div>
              <span className="tag">{o.build.tag}</span>
              <h3>{o.build.h3}</h3>
              <p>{o.build.body}</p>
              <ul>
                {o.build.li.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </div>
          </a>
        </div>

        <p className="offers-extra-label rv">{o.extrasLabel}</p>
        <div className="offers-extra">
          {o.extras.map((x, i) => (
            <a
              className="card small rv"
              style={{ ['--rvd' as string]: `${i * 80}ms` }}
              href="#contact"
              onMouseMove={swell}
              key={x.h3}
            >
              <span className="swell" aria-hidden="true" />
              <h3>{x.h3}</h3>
              <p>{x.body}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
