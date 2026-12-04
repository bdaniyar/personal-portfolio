import en from '../i18n/locales/en.json' with { type: 'json' }
import ru from '../i18n/locales/ru.json' with { type: 'json' }
import kk from '../i18n/locales/kk.json' with { type: 'json' }
import type { Catalogs, PortfolioContent } from './model'

const approved = 'approved' as const
export const catalogs: Catalogs = { en, ru, kk }

// Confirmed owner facts and source-backed drafts. Approval flags follow the content review register.
export const portfolio: PortfolioContent = {
  approvedLocales: [],
  profile: {
    id: 'profile', approval: approved, displayNameKey: 'profile.name', wordmarkKey: 'profile.wordmark',
    titleKey: 'profile.title', introductionKey: 'profile.intro', aboutKey: 'profile.about',
    studySummaryKey: 'profile.study', focusKeys: ['focus.api', 'focus.data', 'focus.ai'],
  },
  featuredProjectId: 'hotel-booking-api',
  projects: [
    { id: 'hotel-booking-api', approval: approved, titleKey: 'project.hotel.title',
      status:'implemented', summaryKey: 'project.hotel.summary', purposeKey: 'project.hotel.purpose', contributionKey: 'project.hotel.contribution',
      highlightKeys: ['project.hotel.features'], technologyIds: ['python','fastapi','postgresql','sqlalchemy','alembic','redis','celery','docker','pytest'],
      repositoryLinkId: 'hotel-repository' },
    { id: 'pythoria', approval: approved, titleKey: 'project.pythoria.title',
      status:'working', summaryKey: 'project.pythoria.summary', purposeKey: 'project.pythoria.purpose', contributionKey: 'project.pythoria.contribution',
      highlightKeys: ['project.pythoria.features'], technologyIds: ['python','fastapi','sqlalchemy','sqlite','react','typescript','docker','pytest'],
      repositoryLinkId: 'pythoria-repository' },
    { id: 'oqyai', approval: approved, titleKey: 'project.oqyai.title',
      status:'prototype', demoLinkId:'oqyai-demo', summaryKey: 'project.oqyai.summary', purposeKey: 'project.oqyai.purpose', contributionKey: 'project.oqyai.contribution',
      highlightKeys: ['project.oqyai.features'], technologyIds: ['python','fastapi','postgresql','sqlalchemy','alembic','react','typescript'] },
    { id: 'studyhub', approval: approved, titleKey: 'project.studyhub.title',
      status:'private', summaryKey: 'project.studyhub.summary', purposeKey: 'project.studyhub.purpose', contributionKey: 'project.studyhub.contribution',
      highlightKeys: ['project.studyhub.features','project.studyhub.ai'], technologyIds: ['python','fastapi','postgresql','sqlalchemy','alembic','redis','react','docker'] },
  ],
  technologies: ['SQL','Java','JavaScript','Pydantic','Docker Compose','GitHub','GitHub Actions','uv','Ruff','Prometheus','Grafana','Sentry','Monaco Editor','xterm.js','Python','FastAPI','PostgreSQL','SQLAlchemy','Alembic','Redis','Celery','Docker','Git','pytest','SQLite','React','TypeScript']
    .map((name) => ({id:name.toLowerCase().replaceAll(' ','-').replaceAll('.','-'),name})),
  skills: [
    ...([['sql','languages'],['pydantic','backend'],['sqlite','data'],['docker-compose','tools'],['github','tools'],['github-actions','tools'],['uv','tools'],['ruff','testing'],['prometheus','testing'],['grafana','testing'],['sentry','testing'],['python','languages'],['fastapi','backend'],['sqlalchemy','data'],['postgresql','data'],
      ['alembic','data'],['redis','jobs'],['celery','jobs'],['docker','tools'],['git','tools'],['pytest','testing']] as const)
      .map(([technologyId,category]) => ({id:'skill-'+technologyId,approval:approved,category,technologyId})),
    ...([['javaNote','languages'],['jsNote','languages'],['async','backend'],['auth','backend'],['dbdesign','data'],['queries','data'],['realtime','jobs'],['linux','tools'],['integration','testing'],['llm','ai']] as const)
      .map(([key,category]) => ({id:'skill-'+key.toLowerCase(),approval:approved,category,nameKey:'skills.'+key})),
    {id:'skill-rest',approval:approved,category:'backend',nameKey:'skills.rest',projectIds:['hotel-booking-api']},
    {id:'skill-ai',approval:approved,category:'ai',nameKey:'skills.aiName',projectIds:['studyhub','oqyai']},
  ],
  education: [
    {id:'kbtu',approval:approved,kind:'university',institutionKey:'education.kbtu',majorKey:'education.majorName',startDate:'2024',endDate:'2028'},
    {id:'school',approval:approved,kind:'school',institutionKey:'education.schoolName'},
  ],
  learning: ['algorithms','databases','oop','architecture','networks','statistics','web','analysis','engineering','security','ml']
    .map((id) => ({id:'learning-'+id,approval:approved,status: ['engineering','security','ml'].includes(id) ? 'current' as const : 'learning-area' as const,
      titleKey:'learning.'+id+'.title',descriptionKey:'learning.'+id+'.description',practicalKnowledgeKeys:['learning.'+id+'.practical'] })),
  achievements: ['decentrathon','orleu'].map((event) => ({
    id:'certificate-'+event,approval:approved,titleKey:'achievement.'+event,descriptionKey:'achievement.certificate',
  })),
  activities: ['decentrathon','orleu'].map((event) => ({
    id:'activity-'+event,approval:approved,kind:'hackathon' as const,titleKey:'activity.'+event+'.title',descriptionKey:'activity.participation',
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
    {id:'oqyai-demo',approval:approved,kind:'demo',labelKey:'project.demo',href:'https://oqyai.onrender.com/'},
    {id:'contact-github',approval:approved,kind:'github',labelKey:'GitHub',href:'https://github.com/bdaniyar'},
    {id:'hotel-repository',approval:approved,kind:'repository',labelKey:'project.repo',href:'https://github.com/bdaniyar/hotel-booking-api'},
    {id:'pythoria-repository',approval:approved,kind:'repository',labelKey:'project.repo',href:'https://github.com/bdaniyar/interview-trainer'},
  ],
  contactLinkIds:['contact-github'],
  media:[],
}
