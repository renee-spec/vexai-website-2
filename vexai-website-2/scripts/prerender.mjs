// Prerenders every route to static HTML after `vite build` + the SSR build.
// Each page gets its own <html lang>, title, meta description, og tags, canonical,
// hreflang and (homepages) JSON-LD, plus the full rendered body.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

// route -> output file (Netlify _redirects maps the clean URLs onto these files)
const ROUTES = [
  ['/', 'index.html'],
  ['/en', 'en.html'],
  ['/voorwaarden', 'voorwaarden.html'],
  ['/privacy', 'privacy.html'],
  ['/en/terms', 'en/terms.html'],
  ['/en/privacy', 'en/privacy.html'],
  ['/404', '404.html'],
]

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function headFor(seo, jsonLd) {
  const lines = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(seo.canonical)}" />`,
    `<meta property="og:locale" content="${seo.lang === 'en' ? 'en_US' : 'nl_NL'}" />`,
    `<link rel="canonical" href="${esc(seo.canonical)}" />`,
    `<link rel="alternate" hreflang="nl" href="${esc(seo.alternates.nl)}" />`,
    `<link rel="alternate" hreflang="en" href="${esc(seo.alternates.en)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${esc(seo.alternates.xDefault)}" />`,
  ]
  if (jsonLd) {
    // escape "<" so the JSON can never close the script tag
    const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
    lines.push(`<script type="application/ld+json">${json}</script>`)
  }
  return lines.join('\n    ')
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo:start-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html template markers missing')
}

for (const [route, file] of ROUTES) {
  const { html, seo, jsonLd } = render(route)
  if (!seo) throw new Error(`no SEO data for ${route}`)
  let page = template
    .replace(/<html lang="[^"]*"/, `<html lang="${seo.lang}"`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headFor(seo, jsonLd))
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${route}">${html}</div>`)
  if (route === '/404') page = page.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page)
  console.log(`prerendered ${route.padEnd(12)} -> dist/${file}`)
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
