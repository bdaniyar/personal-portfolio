import en from '../i18n/locales/en.json'
import ru from '../i18n/locales/ru.json'
import kk from '../i18n/locales/kk.json'
import type { Catalogs, PortfolioContent } from './model'

// Add only verified public records that the owner has approved.
export const portfolio: PortfolioContent = {
  projects: [],
  technologies: [],
  skills: [],
  education: [],
  learning: [],
  achievements: [],
  activities: [],
  interests: [],
  futurePlans: [],
  links: [],
  contactLinkIds: [],
  media: [],
  approvedLocales: [],
}

export const catalogs: Catalogs = { en, ru, kk }
