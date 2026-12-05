import type { ProfessionalLink } from '../content/model'

export function safeDestination(link: ProfessionalLink) {
  if (link.approval !== 'approved') return false
  if (link.kind === 'email') return /^mailto:[^\s?@#]+@[^\s?@#]+\.[^\s?@#]+$/.test(link.href)
  if (!link.href.startsWith('https://')) return false

  try {
    const url = new URL(link.href)
    return !!url.hostname && !url.username && !url.password
  } catch {
    return false
  }
}

export function localImagePath(src: string) {
  return /^\/media\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:avif|jpe?g|png|webp)$/i.test(src)
}
