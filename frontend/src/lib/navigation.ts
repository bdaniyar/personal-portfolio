import type { MouseEvent } from 'react'

export const sectionIds = ['home', 'about', 'projects', 'skills', 'education', 'learning', 'achievements', 'interests', 'contact', 'privacy'] as const
export type SectionId = (typeof sectionIds)[number]
export type AnchorHandler = (event: MouseEvent<HTMLAnchorElement>, id: string) => void

export function displayedSection(headerHeight: number): SectionId {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const requested = atBottom ? fragmentTarget() : null
  const position = requested?.getBoundingClientRect()
  if (requested && position && position.bottom > headerHeight && position.top < window.innerHeight) {
    return sectionForAnchor(requested.id) ?? 'home'
  }

  let active: SectionId = 'home'
  for (const id of sectionIds) {
    const section = document.getElementById(id)
    if (section && section.getBoundingClientRect().top <= headerHeight + 96) active = id
  }
  return active
}

export function sectionForAnchor(id: string) {
  return id.startsWith('project-') ? 'projects' : sectionIds.find((section) => section === id)
}

export function fragmentTarget() {
  const id = window.location.hash.slice(1)
  return sectionForAnchor(id) ? document.getElementById(id) : null
}
