import { portfolio } from '@portfolio-data'
import type { Achievement, Activity, Language } from '../content/model'
import { useCopy } from '../i18n'
import type { AnchorHandler } from '../lib/navigation'
import { PublicLink, Section, VerifiedDate } from '../components/PortfolioUi'
import { Icon } from '../components/Visuals'

export function Education({ locale }: { locale: Language }) {
  const { ui, text } = useCopy()
  return (
    <Section id="education" title={ui('nav.education')} split>
      <ol className="timeline">
        {portfolio.education.map((entry) => (
          <li key={entry.id}>
            <p className="eyebrow">{ui(`education.${entry.kind}`)}</p>
            <h3>{text(entry.institutionKey)}</h3>
            {entry.majorKey && <p>{ui('education.major')}: {text(entry.majorKey)}</p>}
            {entry.summaryKey && <p>{text(entry.summaryKey)}</p>}
            {(entry.startDate || entry.endDate) && (
              <p className="date-line">
                {entry.startDate && <VerifiedDate value={entry.startDate} locale={locale} />}
                {entry.startDate && entry.endDate && ' – '}
                {entry.endDate && <VerifiedDate value={entry.endDate} locale={locale} />}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Learning({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text, t } = useCopy()
  return (
    <Section id="learning" title={ui('sections.learning.heading')} split>
      <div className="editorial-list">
        {portfolio.learning.map((entry) => {
          const project = portfolio.projects.find((candidate) => candidate.id === entry.projectId)
          return (
            <article key={entry.id}>
              <p className="learning-status">{ui(`learning.status.${entry.status}`)}</p>
              <h3>{text(entry.titleKey)}</h3>
              <p>{text(entry.descriptionKey)}</p>
              {entry.practicalKnowledgeKeys.length > 0 && <ul className="detail-list">{entry.practicalKnowledgeKeys.map((key) => <li key={key}>{text(key)}</li>)}</ul>}
              {project && (
                <a className="text-link" href={`#project-${project.id}`} onClick={(event) => navigate(event, `project-${project.id}`)}>
                  {t('actions.projectEvidence', { project: text(project.titleKey) })}
                </a>
              )}
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function ActivityEntry({ item, locale }: { item: Achievement | Activity; locale: Language }) {
  const { text } = useCopy()
  const link = portfolio.links.find((candidate) => candidate.id === item.publicLinkId)
  return (
    <li>
      <h4>{text(item.titleKey)}</h4>
      {item.date && <p className="date-line"><VerifiedDate value={item.date} locale={locale} /></p>}
      <p>{text(item.descriptionKey)}</p>
      {'awardTextKey' in item && item.awardTextKey && <p>{text(item.awardTextKey)}</p>}
      {'roleKey' in item && item.roleKey && <p>{text(item.roleKey)}</p>}
      {'resultKey' in item && item.resultKey && <p>{text(item.resultKey)}</p>}
      <PublicLink link={link} />
    </li>
  )
}

export function Achievements({ locale }: { locale: Language }) {
  const { ui } = useCopy()
  const groups = [
    { label: ui('sections.achievements.awards'), items: portfolio.achievements },
    { label: ui('sections.achievements.hackathons'), items: portfolio.activities.filter((entry) => entry.kind === 'hackathon') },
    { label: ui('sections.achievements.extracurricular'), items: portfolio.activities.filter((entry) => entry.kind === 'extracurricular') },
  ]
  return (
    <Section id="achievements" title={ui('sections.achievements.heading')}>
      <div className="activity-grid">
        {groups.filter(({ items }) => items.length > 0).map(({ label, items }) => (
          <div className="activity-card" key={label}>
            <h3>{label}</h3>
            <ul>{items.map((item) => <ActivityEntry key={item.id} item={item} locale={locale} />)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Interests() {
  const { ui, text } = useCopy()
  const personal = portfolio.interests.filter((entry) => entry.kind === 'personal')
  const professional = portfolio.interests.filter((entry) => entry.kind === 'professional')
  return (
    <Section id="interests" title={ui('sections.interests.heading')} split>
      <div className="editorial-list interests-list">
        <article>
          <h3>{ui('sections.interests.personal')}</h3>
          {personal.length > 0 ? (
            <ul>{personal.map((entry) => <li key={entry.id}>{text(entry.titleKey)}{entry.descriptionKey && <p>{text(entry.descriptionKey)}</p>}</li>)}</ul>
          ) : portfolio.preview && <p>{text(portfolio.preview.hobbiesKey)}</p>}
        </article>
        {professional.length > 0 && <article>
          <h3>{ui('sections.interests.professional')}</h3>
          <ul>{professional.map((entry) => <li key={entry.id}>{text(entry.titleKey)}{entry.descriptionKey && <p>{text(entry.descriptionKey)}</p>}</li>)}</ul>
        </article>}
        <div className="future-plans" data-section="plans">
        {portfolio.futurePlans.map((entry) => (
          <article key={entry.id}>
            <h3>{ui(`sections.interests.${entry.kind}`)}</h3>
            {entry.titleKey && <p className="plan-title">{text(entry.titleKey)}</p>}
            <p>{text(entry.descriptionKey)}</p>
          </article>
        ))}
        </div>
      </div>
    </Section>
  )
}

export function Contact({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text } = useCopy()
  return (
    <Section id="contact" title={ui('nav.contact')} split className="contact-section">
      <p>{ui('contact.intro')}</p>
      <div className="contact-actions">
        {portfolio.contactLinkIds.map((id) => <PublicLink key={id} link={portfolio.links.find((link) => link.id === id)} button />)}
      </div>
      {portfolio.preview && !portfolio.contactLinkIds.length && <p>{text(portfolio.preview.contactKey)}</p>}
      <a className="text-link" href="#privacy" onClick={(event) => navigate(event, 'privacy')}>
        {ui('nav.privacy')}<Icon name="right" size={16} />
      </a>
    </Section>
  )
}

export function Privacy() {
  const { ui } = useCopy()
  return (
    <Section id="privacy" title={ui('sections.privacy.heading')} split className="privacy-section">
      <div className="privacy-copy">
        <p>{ui('privacy.site')} {ui('privacy.preferences')}</p>
        <p>{ui('privacy.hosting')} {ui('privacy.external')}</p>
      </div>
    </Section>
  )
}

export function SiteFooter({ navigate, wordmark }: { navigate: AnchorHandler; wordmark: string }) {
  const { ui, text } = useCopy()
  const copyrightKey = portfolio.profile?.copyrightKey
  return (
    <footer className="shell site-footer">
      <p>{copyrightKey ? text(copyrightKey) : wordmark}</p>
      <nav aria-label={ui('nav.footer')} className="flex flex-wrap">
        <a className="text-link" href="#privacy" onClick={(event) => navigate(event, 'privacy')}>{ui('nav.privacy')}</a>
        <a className="text-link" href="#home" onClick={(event) => navigate(event, 'home')}>{ui('actions.top')}<Icon name="up" size={16} /></a>
      </nav>
    </footer>
  )
}
