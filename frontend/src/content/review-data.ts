import en from './review/en.json' with { type: 'json' }
import ru from './review/ru.json' with { type: 'json' }
import kk from './review/kk.json' with { type: 'json' }
import { portfolio as content, catalogs as copy } from './public-data.ts'

export const portfolio = {
  ...content,
  preview: {
    noticeKey: 'review.notice',
    activitiesKey: 'review.activities.pending',
    hobbiesKey: 'review.hobbies.pending',
    contactKey: 'review.contact.pending',
  },
}
export const catalogs = {
  en: { ...copy.en, ...en }, ru: { ...copy.ru, ...ru }, kk: { ...copy.kk, ...kk },
}
