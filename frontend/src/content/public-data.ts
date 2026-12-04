import en from '../i18n/locales/en.json' with { type: 'json' }
import ru from '../i18n/locales/ru.json' with { type: 'json' }
import kk from '../i18n/locales/kk.json' with { type: 'json' }
import type { Catalogs, PortfolioContent } from './model'

const approved = 'approved' as const
export const catalogs: Catalogs = { en, ru, kk }

// Owner approved publication in EN/RU/KK in the Phase 04.2 exchange.
// Receipt: docs/content/PUBLICATION_APPROVAL.md. No separate native-speaker review is claimed.
export const portfolio: PortfolioContent = {
  approvedLocales: ['en', 'ru', 'kk'],
  profile: {
    id: 'profile', approval: approved, displayNameKey: 'profile.name', wordmarkKey: 'profile.wordmark',
    titleKey: 'profile.title', introductionKey: 'profile.intro', aboutKey: 'profile.about',
    studySummaryKey: 'profile.study', focusKeys: ['focus.api', 'focus.data', 'focus.ai'],
  },
  featuredProjectId: 'hotel-booking-api',
  projects: [
    { id: 'hotel-booking-api', approval: approved, titleKey: 'project.hotel.title',
      status:'implemented', summaryKey: 'project.hotel.summary', purposeKey: 'project.hotel.purpose', contributionKey: 'project.hotel.contribution',
      highlightKeys: ['project.hotel.highlight1','project.hotel.highlight2','project.hotel.highlight3'], technologyIds: ['python', 'fastapi', 'postgresql', 'sqlalchemy', 'redis', 'celery', 'docker'],
      repositoryLinkId: 'hotel-repository' },
    { id: 'pythoria', approval: approved, titleKey: 'project.pythoria.title',
      status:'working', summaryKey: 'project.pythoria.summary', purposeKey: 'project.pythoria.purpose', contributionKey: 'project.pythoria.contribution',
      highlightKeys: ['project.pythoria.highlight1','project.pythoria.highlight2','project.pythoria.highlight3'], technologyIds: ['python', 'fastapi', 'react', 'typescript', 'sqlite', 'docker'],
      repositoryLinkId: 'pythoria-repository' },
    { id: 'oqyai', approval: approved, titleKey: 'project.oqyai.title',
      status:'prototype', repositoryLinkId:'oqyai-repository', summaryKey: 'project.oqyai.summary', purposeKey: 'project.oqyai.purpose', contributionKey: 'project.oqyai.contribution',
      highlightKeys: ['project.oqyai.highlight1','project.oqyai.highlight2','project.oqyai.highlight3'], technologyIds: ['python', 'fastapi', 'postgresql', 'react', 'typescript', 'gemini'] },
    { id: 'studyhub', approval: approved, titleKey: 'project.studyhub.title',
      status:'private', summaryKey: 'project.studyhub.summary', purposeKey: 'project.studyhub.purpose', contributionKey: 'project.studyhub.contribution',
      highlightKeys: ['project.studyhub.highlight1','project.studyhub.highlight2','project.studyhub.highlight3'], technologyIds: ['python', 'fastapi', 'postgresql', 'redis', 'docker', 'react'] },
  ],
  technologies: ['Gemini','SQL','Java','JavaScript','Pydantic','Docker Compose','GitHub','GitHub Actions','uv','Ruff','Prometheus','Grafana','Sentry','Monaco Editor','xterm.js','Python','FastAPI','PostgreSQL','SQLAlchemy','Alembic','Redis','Celery','Docker','Git','pytest','SQLite','React','TypeScript']
    .map((name) => ({id:name.toLowerCase().replaceAll(' ','-').replaceAll('.','-'),name})),
  skills: [
    ...([['python','languages'],['sql','languages'],['fastapi','backend'],['pydantic','backend'],['sqlalchemy','backend'],
      ['postgresql','data'],['sqlite','data'],['alembic','data'],['redis','infrastructure'],['celery','infrastructure'],
      ['docker','infrastructure'],['docker-compose','infrastructure'],['pytest','testing'],['git','testing'],['github-actions','testing'],
      ['uv','testing'],['ruff','testing'],['prometheus','testing'],['grafana','testing'],['sentry','testing']] as const)
      .map(([technologyId,category]) => ({id:'skill-'+technologyId,approval:approved,category,technologyId,
        ...(technologyId === 'fastapi' ? {projectIds:['hotel-booking-api']} : {})})),
    ...([['javaNote','languages'],['jsNote','languages'],['async','backend'],['auth','backend'],['rest','backend'],
      ['dbdesign','data'],['queries','data'],['realtime','infrastructure'],['linux','infrastructure'],['integration','testing'],
      ['llm','ai'],['gemini','ai'],['structured','ai']] as const)
      .map(([key,category]) => ({id:'skill-'+key.toLowerCase(),approval:approved,category,nameKey:'skills.'+key,
        ...(key === 'llm' ? {projectIds:['oqyai']} : {})})),
  ],
  education: [
    {id:'kbtu',approval:approved,kind:'university',institutionKey:'education.kbtu',majorKey:'education.majorName',startDate:'2024',endDate:'2028'},
    {id:'school',approval:approved,kind:'school',institutionKey:'education.schoolName'},
  ],
  learning: ['algorithms','databases','oop','networks','engineering','ml']
    .map((id) => ({id:'learning-'+id,approval:approved,status: ['engineering','security','ml'].includes(id) ? 'current' as const : 'learning-area' as const,
      titleKey:'learning.'+id+'.title',descriptionKey:'learning.'+id+'.description',practicalKnowledgeKeys:['learning.'+id+'.practical'] })),
  achievements: ['decentrathon','orleu'].map((event) => ({
    id:'certificate-'+event,approval:approved,titleKey:'achievement.'+event,descriptionKey:'achievement.certificate',
  })),
  activities: ['decentrathon','orleu'].map((event) => ({
    id:'activity-'+event,approval:approved,kind:'hackathon' as const,achievementId:'certificate-'+event,titleKey:'activity.'+event+'.title',descriptionKey:'activity.participation',
  })),
  interests: [
    ...['series','novels','games'].map((id) => ({id:'hobby-'+id,approval:approved,kind:'personal' as const,titleKey:'hobby.'+id})),
    {id:'interest-backend',approval:approved,kind:'professional',titleKey:'interest.backend'},
  ],
  futurePlans: [
    {id:'career-plan',approval:approved,kind:'career',titleKey:'plan.career.title',descriptionKey:'plan.career.description'},
    {id:'learning-plan',approval:approved,kind:'learning',titleKey:'plan.learning.title',descriptionKey:'plan.learning.description'},
  ],
  links: [
    {id:'oqyai-repository',approval:approved,kind:'repository',labelKey:'project.repo',href:'https://github.com/bdaniyar/oqyai'},
    {id:'contact-github',approval:approved,kind:'github',labelKey:'GitHub',detailKey:'contact.githubDetail',href:'https://github.com/bdaniyar'},
    {id:'contact-linkedin',approval:approved,kind:'linkedin',labelKey:'LinkedIn',detailKey:'contact.linkedinDetail',href:'https://www.linkedin.com/in/bdaniyar/'},
    {id:'contact-telegram',approval:approved,kind:'telegram',labelKey:'Telegram',detailKey:'contact.telegramDetail',href:'https://t.me/brdaniyar'},
    {id:'contact-email',approval:approved,kind:'email',labelKey:'contact.email',detailKey:'contact.emailDetail',href:'mailto:daniarboranov3@gmail.com'},
    {id:'hotel-repository',approval:approved,kind:'repository',labelKey:'project.repo',href:'https://github.com/bdaniyar/hotel-booking-api'},
    {id:'pythoria-repository',approval:approved,kind:'repository',labelKey:'project.repo',href:'https://github.com/bdaniyar/interview-trainer'},
  ],
  contactLinkIds:['contact-github','contact-linkedin','contact-telegram','contact-email'],
  media:[],
}
