import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { SeoSink, type SeoOptions } from './components/Seo'
import { homeJsonLd } from './seo/jsonld'

/** Renders one route to HTML for the prerender step (scripts/prerender.mjs). */
export function render(url: string) {
  const sink: SeoOptions[] = []
  const html = renderToString(
    <StrictMode>
      <SeoSink.Provider value={sink}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </SeoSink.Provider>
    </StrictMode>,
  )
  const seo = sink[sink.length - 1] ?? null
  const jsonLd = url === '/' ? homeJsonLd('nl') : url === '/en' ? homeJsonLd('en') : null
  return { html, seo, jsonLd }
}
