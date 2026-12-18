import { useEffect, useState } from 'react'
import { useLang } from '../i18n'

export function StickyPill() {
  const [on, setOn] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > window.innerHeight * 0.55)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`pillzone ${on ? 'on' : ''}`} role="complementary" aria-label={t.pill.aria}>
      <a href="#contact">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        {t.pill.plan}
      </a>
      <a href="https://wa.me/31613264124" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        WhatsApp
      </a>
    </div>
  )
}

export function CookieBanner({
  visible,
  onClose,
}: {
  visible: boolean
  onClose: () => void
}) {
  const { t, lang } = useLang()
  useEffect(() => {
    document.body.classList.toggle('consent-open', visible)
    return () => document.body.classList.remove('consent-open')
  }, [visible])
  const privacyHref = lang === 'en' ? '/en/privacy' : '/privacy'
  return (
    <div className={`consent ${visible ? 'on' : ''}`} role="dialog" aria-label={t.cookie.aria} aria-hidden={!visible}>
      <p>
        {t.cookie.text} <a href={privacyHref}>{t.footer.privacy}</a>
      </p>
      <div className="consent-row">
        <button className="c-min" onClick={onClose}>{t.cookie.min}</button>
        <button className="c-all" onClick={onClose}>{t.cookie.all}</button>
      </div>
    </div>
  )
}
