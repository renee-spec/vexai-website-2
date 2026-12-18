import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages carry the route they were rendered for. Hydrate only when it matches
// the current URL (the shared 404 page is served for many URLs), otherwise render fresh.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.route === path && root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  root.innerHTML = ''
  createRoot(root).render(app)
}
