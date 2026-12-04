import { portfolio } from '@portfolio-data'
import type { Language } from '../content/model'
import { contentById } from '../content/indexes'
import { useCopy } from '../i18n'
import type { AnchorHandler } from '../lib/navigation'
import { Section, VerifiedDate } from '../components/PortfolioUi'
import { Icon } from '../components/Visuals'
import type { IconName } from '../components/Visuals'
import { safeDestination } from '../lib/destinations'

export function Education({ locale }: { locale: Language }) {
  const { ui, text } = useCopy()
  return <Section id="education" title={ui('nav.education')}>
    <ol className="education-grid">
      {portfolio.education.map((entry) => <li key={entry.id}>
        <p className="eyebrow">{ui(`education.${entry.kind}`)}</p>
        <h3>{text(entry.institutionKey)}</h3>
        {entry.majorKey && <p>{text(entry.majorKey)}</p>}
        {(entry.startDate || entry.endDate) && <p className="date-line">
          {entry.startDate && <VerifiedDate value={entry.startDate} locale={locale} />}
          {entry.startDate && entry.endDate && ' – '}
          {entry.endDate && <VerifiedDate value={entry.endDate} locale={locale} />}
        </p>}
      </li>)}
    </ol>
  </Section>
}

export function Learning() {
  const { ui, text } = useCopy()
  return <Section id="learning" title={ui('sections.learning.heading')}>
    <div className="learning-groups">
      {(['completed', 'learning-area', 'current'] as const).map((status) => {
        const entries = portfolio.learning.filter((entry) => entry.status === status)
        if (!entries.length) return null
        return <div className="learning-group" key={status}>
          <h3 className="group-heading">{ui(status === 'completed' ? 'learning.status.completed' : `learning.group.${status}`)}</h3>
          <div className="learning-grid">
            {entries.map((entry) => <article key={entry.id}>
              <h4>{text(entry.titleKey)}</h4>
              <p>{text(entry.descriptionKey)}</p>
            </article>)}
          </div>
        </div>
      })}
    </div>
  </Section>
}

export function Achievements() {
  const { ui, text } = useCopy()
  return <Section id="achievements" title={ui('sections.achievements.heading')}>
    <div className="activity-grid">
      {portfolio.activities.map((activity) => {
        const achievement = contentById.achievements.get(activity.achievementId ?? '')
        return <article className="activity-card" key={activity.id}>
          <span className="card-icon"><Icon name="award" size={24} /></span>
          <h3>{text(activity.titleKey)}</h3>
          <p>{text(activity.descriptionKey)}</p>
          {achievement && <p className="certificate-note">{text(achievement.descriptionKey)}</p>}
          {activity.id === 'activity-orleu' && <p className="event-project">{ui('activity.oqyai')}</p>}
        </article>
      })}
    </div>
  </Section>
}

export function Interests() {
  const { ui, text } = useCopy()
  return <Section id="interests" title={ui('sections.interests.heading')}>
    <div className="interests-grid">
      <article className="interest-card">
        <h3>{ui('sections.interests.personal')}</h3>
        <ul>{portfolio.interests.filter((entry) => entry.kind === 'personal').map((entry) => <li key={entry.id}>{text(entry.titleKey)}</li>)}</ul>
      </article>
      <article className="interest-card">
        <h3>{ui('sections.interests.professional')}</h3>
        {portfolio.interests.filter((entry) => entry.kind === 'professional').map((entry) => <p key={entry.id}>{text(entry.titleKey)}</p>)}
      </article>
      <div className="future-plans" data-section="plans">
        {portfolio.futurePlans.map((entry) => <article className="interest-card" key={entry.id}>
          <h3>{ui(`sections.interests.${entry.kind}`)}</h3>
          <p>{text(entry.descriptionKey)}</p>
        </article>)}
      </div>
    </div>
  </Section>
}

const contactIcons: Record<string, IconName> = { github: 'github', linkedin: 'linkedin', telegram: 'telegram', email: 'email' }

export function Contact() {
  const { ui, text } = useCopy()
  return <Section id="contact" title={ui('nav.contact')} className="contact-section">
    <p className="section-intro">{ui('contact.intro')}</p>
    <div className="contact-grid">
      {portfolio.contactLinkIds.map((id) => {
        const link = contentById.links.get(id)
        if (!link || !safeDestination(link)) return null
        const label = text(link.labelKey)
        const detail = link.detailKey && text(link.detailKey)
        return <a className="contact-card" key={id} href={link.href} aria-label={detail ? `${label}: ${detail}` : label}>
          <Icon name={contactIcons[link.kind] ?? 'code'} size={24} />
          <span><strong>{label}</strong>{detail && <span className="contact-detail">{detail}</span>}</span>
        </a>
      })}
    </div>
  </Section>
}

export function SiteFooter({ navigate, wordmark }: { navigate: AnchorHandler; wordmark: string }) {
  const { ui } = useCopy()
  return <footer className="site-footer">
    <div className="shell">
      <section id="privacy" data-section="privacy" className="privacy-block" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading" data-section-heading tabIndex={-1}>{ui('nav.privacy')}</h2>
        <p>{ui('privacy.site')} {ui('privacy.preferences')} {ui('privacy.hosting')} {ui('privacy.external')}</p>
      </section>
      <div className="footer-bottom">
        <p>{wordmark}</p>
        <nav aria-label={ui('nav.footer')}>
          <a className="text-link" href="#privacy" onClick={(event) => navigate(event, 'privacy')}>{ui('nav.privacy')}</a>
          <a className="text-link" href="#home" onClick={(event) => navigate(event, 'home')}>{ui('actions.top')}</a>
        </nav>
      </div>
    </div>
  </footer>
}
