import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import { LangProvider } from './i18n'
import { useSeo } from './components/Seo'
import type { Lang } from './i18n/translations'

const SITE = 'https://vexai.nl'

const homeSeo: Record<Lang, { title: string; description: string }> = {
  nl: {
    title: 'Vexai | AI agents en automatisering voor ondernemers',
    description:
      'Met een AI-scan kijken we eerst waar je als ondernemer tijd verliest of vastloopt. Daarna bouwen we een AI agent of automatisering die dat werk overneemt.',
  },
  en: {
    title: 'Vexai | AI agents and automation for business owners',
    description:
      'With an AI scan we first look at where your business loses time or gets stuck. Then we build an AI agent or automation that takes that work off your hands.',
  },
}

function HomePage({ lang }: { lang: Lang }) {
  const seo = homeSeo[lang]
  useSeo({
    lang,
    title: seo.title,
    description: seo.description,
    canonical: lang === 'en' ? `${SITE}/en` : `${SITE}/`,
    alternates: { nl: `${SITE}/`, en: `${SITE}/en`, xDefault: `${SITE}/` },
  })
  return (
    <LangProvider lang={lang}>
      <Home />
    </LangProvider>
  )
}

function TermsPage({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Terms />
    </LangProvider>
  )
}

function PrivacyPage({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Privacy />
    </LangProvider>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage lang="nl" />} />
        <Route path="/en" element={<HomePage lang="en" />} />
        <Route path="/voorwaarden" element={<TermsPage lang="nl" />} />
        <Route path="/privacy" element={<PrivacyPage lang="nl" />} />
        <Route path="/en/terms" element={<TermsPage lang="en" />} />
        <Route path="/en/privacy" element={<PrivacyPage lang="en" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
