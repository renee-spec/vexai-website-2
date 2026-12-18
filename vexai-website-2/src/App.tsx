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
    title: 'Vexai | AI-scan, AI agents, automatisering en AI consultancy',
    description:
      'Vexai helpt bedrijven in Nederland en wereldwijd met een AI-scan, AI agents, AI automatiseringen en AI consultancy en workshops. Helder geprijsd en direct toepasbaar.',
  },
  en: {
    title: 'Vexai | AI scan, AI agents, automation and AI consultancy',
    description:
      'Vexai helps businesses in the Netherlands and worldwide with an AI scan, AI agents, AI automations and AI consultancy and workshops. Clear pricing, directly usable.',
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
