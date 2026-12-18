import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import { AboutPage, BlogPage, ServicePage, ServicesPage } from './pages/Subpages'
import { LangProvider } from './i18n'
import { useSeo } from './components/Seo'
import type { Lang } from './i18n/translations'
import { PAGES, SERVICE_KEYS, seoLinks } from './routes'
import { homeJsonLd } from './seo/jsonld'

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
  useSeo({ lang, ...homeSeo[lang], ...seoLinks('home', lang), jsonLd: homeJsonLd(lang) })
  return <Home />
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const LANGS: Lang[] = ['nl', 'en']

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {LANGS.flatMap((lang) => {
          const wrap = (p: string, el: React.ReactNode) => (
            <Route key={p} path={p} element={<LangProvider lang={lang} key={p}>{el}</LangProvider>} />
          )
          return [
            wrap(PAGES.home[lang], <HomePage lang={lang} />),
            wrap(PAGES.services[lang], <ServicesPage />),
            ...SERVICE_KEYS.map((k) => wrap(PAGES[k][lang], <ServicePage k={k} />)),
            wrap(PAGES.about[lang], <AboutPage />),
            wrap(PAGES.blog[lang], <BlogPage />),
            wrap(PAGES.terms[lang], <Terms />),
            wrap(PAGES.privacy[lang], <Privacy />),
          ]
        })}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
