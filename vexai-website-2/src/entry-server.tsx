import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { SeoSink, type SeoOptions } from './components/Seo'

export { PAGES, SITE } from './routes'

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
  return { html, seo: sink[sink.length - 1] ?? null }
}
