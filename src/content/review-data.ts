import type { Catalogs, PortfolioContent, Skill } from './model'
import { catalogs as base } from './public-data.ts'
import en from './review/en.json' with { type: 'json' }
import ru from './review/ru.json' with { type: 'json' }
import kk from './review/kk.json' with { type: 'json' }

const pending = 'pending' as const
const contributionKey = 'review.projects.pendingContribution'
const skill = (technologyId: string, category: Skill['category']): Skill => ({
  id: `skill-${technologyId}`,
  technologyId,
  category,
  approval: pending,
})

export const catalogs: Catalogs = {
  en: { ...base.en, ...en },
  ru: { ...base.ru, ...ru },
  kk: { ...base.kk, ...kk },
}

// Neutral layout data for the review build. Public README summaries are presented as candidates.
export const portfolio: PortfolioContent = {
  preview: {
    noticeKey: 'review.notice',
    activitiesKey: 'review.activities.pending',
    hobbiesKey: 'review.hobbies.pending',
    contactKey: 'review.contact.pending',
  },
  approvedLocales: [],
  profile: {
    id: 'review-profile',
    approval: pending,
    wordmarkKey: 'review.brand',
    displayNameKey: 'review.profile.name',
    titleKey: 'review.profile.title',
    introductionKey: 'review.profile.intro',
    aboutKey: 'review.profile.about',
    studySummaryKey: 'review.profile.study',
    focusKeys: ['review.focus.apis', 'review.focus.data', 'review.focus.ai'],
  },
  featuredProjectId: 'hotel-booking-api',
  projects: [
    {
      id: 'hotel-booking-api',
      approval: pending,
      titleKey: 'review.projects.hotel.title',
      summaryKey: 'review.projects.hotel.summary',
      purposeKey: 'review.projects.hotel.purpose',
      contributionKey,
      technologyIds: ['fastapi', 'postgresql', 'redis', 'celery'],
    },
    {
      id: 'pythoria',
      approval: pending,
      titleKey: 'review.projects.pythoria.title',
      summaryKey: 'review.projects.pythoria.summary',
      purposeKey: 'review.projects.pythoria.purpose',
      contributionKey,
      technologyIds: ['python', 'fastapi', 'postgresql'],
    },
    ...(['education', 'productivity'] as const).map((category) => ({
      id: `candidate-${category}`,
      approval: pending,
      titleKey: `review.projects.${category}.title`,
      summaryKey: `review.projects.${category}.summary`,
      purposeKey: 'review.projects.pendingPurpose',
      contributionKey,
      technologyIds: [],
    })),
  ],
  technologies: [
    { id: 'python', name: 'Python' },
    { id: 'fastapi', name: 'FastAPI' },
    { id: 'postgresql', name: 'PostgreSQL' },
    { id: 'sqlalchemy', name: 'SQLAlchemy' },
    { id: 'redis', name: 'Redis' },
    { id: 'celery', name: 'Celery' },
    { id: 'docker', name: 'Docker' },
    { id: 'git', name: 'Git' },
    { id: 'pytest', name: 'pytest' },
  ],
  skills: [
    skill('python', 'languages'),
    skill('fastapi', 'backend'),
    skill('postgresql', 'data'),
    skill('sqlalchemy', 'data'),
    skill('redis', 'jobs'),
    skill('celery', 'jobs'),
    skill('docker', 'tools'),
    skill('git', 'tools'),
    skill('pytest', 'testing'),
    { id: 'skill-ai-integration', approval: pending, category: 'ai', nameKey: 'review.skills.ai' },
  ],
  education: [
    { id: 'kbtu', approval: pending, kind: 'university', institutionKey: 'review.education.kbtu', majorKey: 'review.education.major' },
    { id: 'review-school', approval: pending, kind: 'school', institutionKey: 'review.education.school' },
  ],
  learning: [{ id: 'review-learning', approval: pending, titleKey: 'review.learning.title', descriptionKey: 'review.learning.description', practicalKnowledgeKeys: [] }],
  achievements: [],
  activities: [],
  interests: [{ id: 'review-backend', approval: pending, kind: 'professional', titleKey: 'review.future.title' }],
  futurePlans: [
    { id: 'review-career', approval: pending, kind: 'career', titleKey: 'review.career.title', descriptionKey: 'review.career.description' },
    { id: 'review-future-learning', approval: pending, kind: 'learning', titleKey: 'review.future.title', descriptionKey: 'review.future.description' },
  ],
  links: [],
  contactLinkIds: [],
  media: [],
}
