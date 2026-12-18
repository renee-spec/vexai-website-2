import { useState, type FormEvent } from 'react'
import { useLang } from '../i18n'
import { path } from '../routes'

/** Netlify Forms name. The static twin of this form lives in index.html so Netlify detects it at deploy. */
const CALLBACK_FORM = 'terugbellen'

type Status = 'idle' | 'sending' | 'ok' | 'error'

export default function Contact() {
  const { t, lang } = useLang()
  const c = t.contact
  const f = c.form
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    setStatus('sending')
    const body = new URLSearchParams()
    new FormData(form).forEach((v, k) => body.append(k, String(v)))
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('ok')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const req = <span className="req" aria-hidden="true"> *</span>

  return (
    <section id="contact" className="callback-section">
      <div className="wrap">
        <div className="callback rv">
          <div className="callback-info">
            <h2>{c.h2}</h2>
            <p>{c.sub}</p>
            <div className="callback-person">
              <img src="/img/founder.webp" alt={c.alt} loading="lazy" width="64" height="64" />
              <div>
                <strong>{c.person}</strong>
                <span>{c.hours}</span>
                <a href="tel:+31613264124">+31 6 13264124</a>
              </div>
            </div>
          </div>

          <div className="callback-form">
            {status === 'ok' ? (
              <div className="form-ok" role="status">
                <strong>{f.okTitle}</strong>
                <p>{f.okBody}</p>
              </div>
            ) : (
              <form name={CALLBACK_FORM} method="POST" action="/" onSubmit={onSubmit}>
                <input type="hidden" name="form-name" value={CALLBACK_FORM} />
                <input type="hidden" name="taal" value={lang} />
                <p hidden>
                  <label>
                    Niet invullen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>
                <label htmlFor="cb-name">
                  {f.name}
                  {req}
                </label>
                <input id="cb-name" name="naam" type="text" autoComplete="name" required />
                <label htmlFor="cb-company">
                  {f.company}
                  {req}
                </label>
                <input id="cb-company" name="bedrijf" type="text" autoComplete="organization" required />
                <label htmlFor="cb-phone">
                  {f.phone}
                  {req}
                </label>
                <input
                  id="cb-phone"
                  name="telefoon"
                  type="tel"
                  autoComplete="tel"
                  defaultValue="+31 "
                  pattern="[^0-9]*([0-9][^0-9]*){9,}"
                  title={f.phone}
                  required
                />
                <label htmlFor="cb-email">
                  {f.email}
                  {req}
                </label>
                <input id="cb-email" name="email" type="email" autoComplete="email" required />
                <button className="btn btn-accent" type="submit" disabled={status === 'sending'}>
                  <span className="fill" aria-hidden="true" />
                  {status === 'sending' ? f.sending : f.submit}
                </button>
                {status === 'error' ? (
                  <p className="form-error" role="alert">
                    {f.error}{' '}
                    <a href="https://wa.me/31613264124" target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </p>
                ) : null}
                <p className="form-privacy">
                  {f.privacyPre} <a href={path('privacy', lang)}>{f.privacyLink}</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
