import en from '../i18n/locales/en.json' with { type: 'json' }
import ru from '../i18n/locales/ru.json' with { type: 'json' }
import kk from '../i18n/locales/kk.json' with { type: 'json' }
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
