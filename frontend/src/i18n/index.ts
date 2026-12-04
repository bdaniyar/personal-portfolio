import i18next from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import { catalogs } from '@portfolio-data'
import { languages } from '../content/model'
import type { Language } from '../content/model'
import { completeCatalog, parseLanguage } from '../content/validation'
import { readPreference } from '../lib/preferences'
import type en from './locales/en.json'

type UiKey = keyof typeof en
export type TranslateContent = (key: string) => string

export function supportedCatalog(language: Language) {
  return completeCatalog(catalogs[language], catalogs.en)
}

export function updateDocumentLanguage(language: Language) {
  const catalog = catalogs[language]
  document.documentElement.lang = language
  document.title = catalog['meta.title']
  document.querySelector('meta[name="description"]')?.setAttribute('content', catalog['meta.description'])
}

export async function initializeI18n() {
  const saved = parseLanguage(readPreference('locale'))
  const language = saved && supportedCatalog(saved) ? saved : 'en'

  await i18next.use(initReactI18next).init({
    lng: language,
    supportedLngs: languages,
    fallbackLng: false,
    keySeparator: false,
    resources: {
      en: { translation: catalogs.en },
      ru: { translation: catalogs.ru },
      kk: { translation: catalogs.kk },
    },
    interpolation: { escapeValue: false },
  })

  updateDocumentLanguage(language)
}

export function useCopy() {
  const { t, i18n } = useTranslation()
  const ui = (key: UiKey) => t(key, { defaultValue: '…' })
  const text: TranslateContent = (key) => t(key, { defaultValue: ui('content.unavailable') })
  return { ui, text, t, i18n }
}
