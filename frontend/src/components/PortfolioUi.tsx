import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Language, MediaAsset, ProfessionalLink } from '../content/model'
import { useCopy } from '../i18n'
import type { SectionId } from '../lib/navigation'
import { localImagePath, safeDestination } from '../lib/destinations'
import { Icon } from './Visuals'

export function Section({ id, title, children, split = false, className = '' }: {
  id: Exclude<SectionId, 'home'>; title: string; children: ReactNode; split?: boolean; className?: string
}) {
  const markers: Record<string, string> = {
    projects: 'projects', education: 'education', learning: 'subjects',
    achievements: 'activities', contact: 'contact', privacy: 'privacy',
  }
  return (
    <section data-section={markers[id]} className={`section ${split ? 'section-split' : ''} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} data-section-heading tabIndex={-1}>{title}</h2>
      <div className="section-content">{children}</div>
    </section>
  )
}

export function Tags({ values }: { values: string[] }) {
  if (!values.length) return null
  return (
    <ul className="tags flex flex-wrap">
      {values.map((value) => <li key={value}>{value}</li>)}
    </ul>
  )
}

export function PublicLink({ link, button = false }: { link?: ProfessionalLink; button?: boolean }) {
  const { text } = useCopy()
  if (!link || !safeDestination(link)) return null

  return (
    <a className={button ? 'button button-secondary' : 'text-link'} href={link.href}
      aria-label={link.contextKey ? text(link.contextKey) : undefined}>
      {text(link.labelKey)}<Icon name="external" size={16} />
    </a>
  )
}

export function MediaFrame({ asset, loading = 'lazy' }: { asset?: MediaAsset; loading?: 'lazy' | 'eager' }) {
  const { text } = useCopy()
  const [failed, setFailed] = useState(false)
  if (!asset || failed || asset.approval !== 'approved' || !localImagePath(asset.src)) return null

  return (
    <figure className="media-frame">
      <img src={asset.src} width={asset.width} height={asset.height} loading={loading} decoding="async"
        alt={asset.purpose === 'informative' && asset.altKey ? text(asset.altKey) : ''} onError={() => setFailed(true)} />
      {(asset.captionKey || asset.creditKey) && (
        <figcaption>
          {asset.captionKey && <span>{text(asset.captionKey)}</span>}
          {asset.creditKey && <span>{text(asset.creditKey)}</span>}
        </figcaption>
      )}
    </figure>
  )
}

export function VerifiedDate({ value, locale }: { value: string; locale: Language }) {
  if (/^\d{4}$/.test(value)) return <time dateTime={value}>{value}</time>
  const date = new Date(value + 'T00:00:00Z')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime())) return null
  return <time dateTime={value}>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(date)}</time>
}
