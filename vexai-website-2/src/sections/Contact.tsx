import { useState, type FormEvent } from 'react'
import SplitChars from '../components/SplitChars'
import { useLang } from '../i18n'

/** Netlify Forms name. The static twin of this form lives in index.html so Netlify detects it at deploy. */
export const CALLBACK_FORM = 'terugbellen'

type Status = 'idle' | 'sending' | 'ok' | 'error'

export default function Contact() {
  const { t, lang } = useLang()
  const f = t.contact.form
  const [status, setStatus] = useState<Status>('idle')
  const privacyHref = lang === 'en' ? '/en/privacy' : '/privacy'

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    setStatus('sending')
    const data = new FormData(form)
    const body = new URLSearchParams()
    data.forEach((v, k) => body.append(k, String(v)))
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

  return (
    <section id="contact">
      <div className="wrap contact-inner">
        <SplitChars as="h2" className="h2" text={t.contact.h2} />
        <p className="lead-sub rv" style={{ margin: '18px auto 0', maxWidth: '56ch' }}>
          {t.contact.sub}
        </p>

        {status === 'ok' ? (
          <div className="lead-form" role="status">
            <div className="form-ok">
              <strong>{f.okTitle}</strong>
              <p>{f.okBody}</p>
            </div>
          </div>
        ) : (
          <form
            className="lead-form rv"
            name={CALLBACK_FORM}
            method="POST"
            action="/"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="form-name" value={CALLBACK_FORM} />
            <input type="hidden" name="taal" value={lang} />
            <p hidden>
              <label>
                Niet invullen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <label htmlFor="cb-name">{f.name}</label>
            <input id="cb-name" name="naam" type="text" autoComplete="name" placeholder={f.name} required />
            <label htmlFor="cb-company">{f.company}</label>
            <input id="cb-company" name="bedrijf" type="text" autoComplete="organization" placeholder={f.company} />
            <label htmlFor="cb-phone">{f.phone}</label>
            <input id="cb-phone" name="telefoon" type="tel" autoComplete="tel" placeholder={f.phone} required />
            <label htmlFor="cb-email">{f.email}</label>
            <input id="cb-email" name="email" type="email" autoComplete="email" placeholder={f.email} required />
            <label htmlFor="cb-moment">{f.moment}</label>
            <input id="cb-moment" className="full" name="moment" type="text" placeholder={f.moment} />
            <label htmlFor="cb-message">{f.message}</label>
            <textarea id="cb-message" className="full" name="bericht" placeholder={f.message} />
            <div className="form-foot">
              <button className="btn btn-accent" type="submit" disabled={status === 'sending'}>
                <span className="fill" aria-hidden="true" />
                {status === 'sending' ? f.sending : f.submit}
              </button>
              {status === 'error' ? (
                <p className="form-error" role="alert">
                  {f.error}
                </p>
              ) : null}
              <p className="form-privacy">
                {f.privacyPre} <a href={privacyHref}>{f.privacyLink}</a>.
              </p>
            </div>
          </form>
        )}

        <p className="form-note rv">
          {t.contact.note}{' '}
          <a href="https://wa.me/31613264124" target="_blank" rel="noreferrer">WhatsApp</a>{' '}
          <a href="mailto:renee@vexai.nl">renee@vexai.nl</a>
        </p>
      </div>
    </section>
  )
}
