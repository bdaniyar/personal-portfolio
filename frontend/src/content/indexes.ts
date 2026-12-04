import { portfolio } from '@portfolio-data'

// Build inputs validate unique IDs; selected review/public content is static at runtime.
function indexById<T extends { id: string }>(records: readonly T[]): ReadonlyMap<string, T> {
  return new Map(records.map((record) => [record.id, record]))
}

export const contentById = {
  technologies: indexById(portfolio.technologies),
  projects: indexById(portfolio.projects),
  links: indexById(portfolio.links),
  achievements: indexById(portfolio.achievements),
}
