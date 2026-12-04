export const languages = ['en', 'ru', 'kk'] as const
export type Language = (typeof languages)[number]
export type Catalogs = Record<Language, Record<string, string>>
export type TextKey = string

export const skillCategories = ['languages', 'backend', 'data', 'infrastructure', 'testing', 'ai'] as const
type SkillCategory = (typeof skillCategories)[number]

interface RecordIdentity {
  id: string
  approval: 'approved' | 'pending'
}

export interface Profile extends RecordIdentity {
  displayNameKey: TextKey
  titleKey: TextKey
  introductionKey: TextKey
  aboutKey: TextKey
  studySummaryKey: TextKey
  focusKeys: TextKey[]
  wordmarkKey?: TextKey
  portraitId?: string
  copyrightKey?: TextKey
}

export interface Project extends RecordIdentity {
  titleKey: TextKey
  summaryKey: TextKey
  purposeKey: TextKey
  contributionKey: TextKey
  technologyIds: string[]
  status?: 'active' | 'archived' | 'prototype' | 'implemented' | 'working' | 'private'
  highlightKeys?: TextKey[]
  mediaId?: string
  repositoryLinkId?: string
  demoLinkId?: string
}

export interface Skill extends RecordIdentity {
  category: SkillCategory
  nameKey?: TextKey
  technologyId?: string
  summaryKey?: TextKey
  projectIds?: string[]
}

export interface Education extends RecordIdentity {
  kind: 'university' | 'school'
  institutionKey: TextKey
  majorKey?: TextKey
  startDate?: string
  endDate?: string
  summaryKey?: TextKey
}

export interface LearningEntry extends RecordIdentity {
  titleKey: TextKey
  descriptionKey: TextKey
  practicalKnowledgeKeys: TextKey[]
  status: 'completed' | 'current' | 'learning-area'
  projectId?: string
}

export interface Achievement extends RecordIdentity {
  titleKey: TextKey
  descriptionKey: TextKey
  date?: string
  awardTextKey?: TextKey
  publicLinkId?: string
}

export interface Activity extends RecordIdentity {
  kind: 'hackathon' | 'extracurricular'
  titleKey: TextKey
  descriptionKey: TextKey
  roleKey?: TextKey
  resultKey?: TextKey
  date?: string
  publicLinkId?: string
  achievementId?: string
}

export interface Interest extends RecordIdentity {
  kind: 'personal' | 'professional'
  titleKey: TextKey
  descriptionKey?: TextKey
}

export interface FuturePlan extends RecordIdentity {
  kind: 'career' | 'learning'
  descriptionKey: TextKey
  titleKey?: TextKey
}

export interface ProfessionalLink extends RecordIdentity {
  kind: 'github' | 'linkedin' | 'telegram' | 'email' | 'repository' | 'demo' | 'evidence'
  labelKey: TextKey
  href: string
  contextKey?: TextKey
  detailKey?: TextKey
}

export interface MediaAsset extends RecordIdentity {
  src: string
  width: number
  height: number
  purpose: 'informative' | 'decorative'
  altKey?: TextKey
  captionKey?: TextKey
  creditKey?: TextKey
}

export interface PortfolioContent {
  profile?: Profile
  featuredProjectId?: string
  projects: Project[]
  technologies: { id: string; name: string }[]
  skills: Skill[]
  education: Education[]
  learning: LearningEntry[]
  achievements: Achievement[]
  activities: Activity[]
  interests: Interest[]
  futurePlans: FuturePlan[]
  links: ProfessionalLink[]
  contactLinkIds: string[]
  media: MediaAsset[]
  approvedLocales: Language[]
  preview?: { noticeKey: TextKey; activitiesKey: TextKey; hobbiesKey: TextKey; contactKey: TextKey }
}
