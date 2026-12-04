import type { Catalogs, Language, PortfolioContent } from './model.ts'
import { languages } from './model.ts'
import { validContentDate } from './dates.ts'
import { localImagePath, safeDestination } from '../lib/destinations.ts'

type Catalog = Catalogs['en']

export function completeCatalog(candidate: Catalog, reference: Catalog) {
  return Object.keys(candidate).length === Object.keys(reference).length &&
    Object.keys(reference).every((key) => typeof candidate[key] === 'string' && !!candidate[key].trim())
}

const placeholder = /OWNER_INPUT_REQUIRED|REVIEW_REQUIRED|\b(?:TODO|TBD|Lorem ipsum)\b|\[(?:approved|placeholder|name|pending)[^\]]*\]/i

export function validateContent(data: PortfolioContent, catalogs: Catalogs, release: boolean) {
  const issues: string[] = []
  const records = [
    ...(data.profile ? [data.profile] : []),
    ...data.projects, ...data.skills, ...data.education, ...data.learning,
    ...data.achievements, ...data.activities, ...data.interests,
    ...data.futurePlans, ...data.links, ...data.media,
  ]

  for (const language of languages) {
    if (!completeCatalog(catalogs[language], catalogs.en)) {
      issues.push(`Locale ${language} has missing, extra or empty translation keys.`)
    }
    if (release && Object.entries(catalogs[language]).some(([key, value]) => key.startsWith('review.') || placeholder.test(value))) {
      issues.push(`Locale ${language} contains a development key or placeholder.`)
    }
  }

  const textKeys = new Set(['meta.title', 'meta.description', 'privacy.site', 'privacy.preferences', 'privacy.hosting', 'privacy.external'])
  for (const record of records) {
    for (const [field, value] of Object.entries(record)) {
      if (['date', 'startDate', 'endDate'].includes(field) && typeof value === 'string' && !validContentDate(value)) {
        issues.push(`Invalid calendar date: ${record.id}.${field}.`)
      }
      if (field.endsWith('Key') && typeof value === 'string') textKeys.add(value)
      if (field.endsWith('Keys') && Array.isArray(value)) {
        for (const key of value) textKeys.add(String(key))
      }
    }
  }
  if (data.preview) Object.values(data.preview).forEach((key) => textKeys.add(key))

  for (const key of textKeys) {
    if (!key.trim() || languages.some((language) => !catalogs[language][key]?.trim())) {
      issues.push(`Missing translated text: ${key || '(empty key)'}.`)
    }
    if (release && key.startsWith('review.')) issues.push(`Development text reference: ${key}.`)
  }

  const idSet = new Set<string>()
  for (const record of [...records, ...data.technologies]) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id) || idSet.has(record.id)) {
      issues.push(`Invalid or duplicate content ID: ${record.id}.`)
    }
    idSet.add(record.id)
  }

  const checkReferences = (
    recordsToCheck: readonly { id: string }[],
    references: readonly (string | undefined)[],
    label: string,
  ) => {
    const ids = new Set(recordsToCheck.map((record) => record.id))
    for (const id of references) {
      if (id !== undefined && !ids.has(id)) issues.push(`Unknown ${label} reference: ${id}.`)
    }
  }

  checkReferences(data.projects, [data.featuredProjectId, ...data.skills.flatMap((skill) => skill.projectIds ?? []),
    ...data.learning.map((entry) => entry.projectId)], 'project')
  checkReferences(data.technologies, [...data.projects.flatMap((project) => project.technologyIds),
    ...data.skills.map((skill) => skill.technologyId)], 'technology')
  checkReferences(data.media, [data.profile?.portraitId, ...data.projects.map((project) => project.mediaId)], 'media')
  checkReferences(data.links, [...data.contactLinkIds,
    ...data.projects.flatMap((project) => [project.repositoryLinkId, project.demoLinkId]),
    ...[...data.activities, ...data.achievements].map((record) => record.publicLinkId)], 'link')
  checkReferences(data.achievements, data.activities.map((activity) => activity.achievementId), 'achievement')

  for (const link of data.links) {
    if (!safeDestination(link)) issues.push(`Unapproved or invalid destination: ${link.id}.`)
  }
  for (const media of data.media) {
    if (!localImagePath(media.src) || !Number.isInteger(media.width) || media.width < 1 ||
      !Number.isInteger(media.height) || media.height < 1 || (media.purpose === 'informative' && !media.altKey)) {
      issues.push(`Invalid media path, size or text alternative: ${media.id}.`)
    }
  }

  if (release) {
    if (data.preview) issues.push('Review fixtures cannot enter a release.')
    for (const record of records) {
      if (record.approval !== 'approved') issues.push(`Approval pending: ${record.id}.`)
    }
    if (data.approvedLocales.length !== languages.length || languages.some((language) => !data.approvedLocales.includes(language))) {
      issues.push('All three public translations need owner review.')
    }

    const requiredContent: [string, boolean][] = [
      ['approved profile with technical focus', !!data.profile?.focusKeys.length],
      ['project with a technology stack', data.projects.length > 0 && data.projects.every((project) => project.technologyIds.length > 0)],
      ['evidence-based skills', data.skills.length > 0 && data.skills.every((skill) => !!(skill.nameKey || skill.technologyId))],
      ['university entry with major and previous high school', data.education.some((entry) => entry.kind === 'university' && !!entry.majorKey) &&
        data.education.some((entry) => entry.kind === 'school')],
      ['completed learning or verified learning areas with practical knowledge', data.learning.length > 0 && data.learning.every((entry) => entry.practicalKnowledgeKeys.length > 0 && entry.approval === 'approved')],
      ['achievements and activities', data.achievements.length > 0 && data.activities.length > 0],
      ['personal interests and future plans', data.interests.some((entry) => entry.kind === 'personal') && data.futurePlans.length > 0],
      ['approved professional contact', data.contactLinkIds.some((id) => data.links.some((link) => link.id === id && safeDestination(link)))],
    ]
    for (const [label, present] of requiredContent) {
      if (!present) issues.push(`Required content missing: ${label}.`)
    }
  }

  return issues
}

export function parseLanguage(value: string | null | undefined): Language | undefined {
  return languages.find((language) => language === value)
}
