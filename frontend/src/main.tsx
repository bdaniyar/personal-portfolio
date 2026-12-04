import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { initializeI18n } from './i18n'
import { parseTheme, readPreference, systemTheme } from './lib/preferences'
import './styles/site.css'

document.documentElement.dataset.theme = parseTheme(readPreference('theme')) ?? systemTheme()

void initializeI18n().then(() => {
  const root = document.getElementById('root')
  if (root) createRoot(root).render(<StrictMode><App /></StrictMode>)
})
