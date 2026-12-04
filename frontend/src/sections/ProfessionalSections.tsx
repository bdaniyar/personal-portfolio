import { portfolio } from '@portfolio-data'
import type { Project } from '../content/model'
import { skillCategories } from '../content/model'
import { useCopy } from '../i18n'
import type { AnchorHandler } from '../lib/navigation'
import { PublicLink, Section, Tags } from '../components/PortfolioUi'
import { Icon } from '../components/Visuals'
import type { IconName } from '../components/Visuals'

const technologies = new Map(portfolio.technologies.map((tech) => [tech.id, tech.name]))
const projects = new Map(portfolio.projects.map((project) => [project.id, project]))
const projectIcons: Record<string, IconName> = {
  'hotel-booking-api': 'hotel', pythoria: 'code', oqyai: 'book', studyhub: 'community',
}

export function Hero({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text } = useCopy()
  const profile = portfolio.profile
  return (
    <section data-section="intro" id="home" className="hero" aria-labelledby="home-heading">
      <p className="eyebrow">{profile && text(profile.titleKey)}</p>
      <h1 id="home-heading" tabIndex={-1} data-section-heading>{profile ? text(profile.displayNameKey) : ui('meta.title')}</h1>
      <p className="profile-location">{text('profile.location')}</p>
      <p className="hero-intro">{profile ? text(profile.introductionKey) : ui('meta.description')}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects" onClick={(event) => navigate(event, 'projects')}>{ui('actions.projects')}</a>
        <a className="button button-secondary" href="#contact" onClick={(event) => navigate(event, 'contact')}>{ui('actions.contact')}</a>
      </div>
      <Tags values={['Python', 'FastAPI', 'PostgreSQL']} />
    </section>
  )
}

export function About() {
  const { ui, text } = useCopy()
  return (
    <Section id="about" title={ui('nav.about')} className="about">
      {portfolio.profile && <>
        <p className="about-intro">{text(portfolio.profile.aboutKey)}</p>
        <Tags values={portfolio.profile.focusKeys.map(text)} />
      </>}
    </Section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { ui, text } = useCopy()
  const repo = portfolio.links.find((link) => link.id === project.repositoryLinkId)
  const demo = portfolio.links.find((link) => link.id === project.demoLinkId)
  const stack = project.technologyIds.flatMap((id) => technologies.get(id) ?? [])
  return (
    <article className="project-card" id={`project-${project.id}`} aria-labelledby={`title-${project.id}`}>
      <div className="project-heading">
        <span className="card-icon"><Icon name={projectIcons[project.id] ?? 'code'} size={24} /></span>
        <div>
          <h3 id={`title-${project.id}`} tabIndex={-1} data-section-heading>{text(project.titleKey)}</h3>
          {project.status && <p className="project-status">{ui(`project.status.${project.status}`)}</p>}
        </div>
        {portfolio.featuredProjectId === project.id && <span className="featured-label">{ui('project.featured')}</span>}
      </div>
      <p className="project-summary">{text(project.summaryKey)}</p>
      <p className="project-contribution"><span>{ui('project.contribution')}. </span>{text(project.contributionKey)}</p>
      {!!project.highlightKeys?.length && <ul className="detail-list">{project.highlightKeys.map((key) => <li key={key}>{text(key)}</li>)}</ul>}
      <div className="project-bottom">
        <Tags values={stack} />
        <div className="project-links">
          {repo || demo ? <><PublicLink link={repo} context={`${text(project.titleKey)}: ${ui('project.repo')}`} /><PublicLink link={demo} /></> : <span className="private-note">{ui('project.private')}</span>}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const { ui } = useCopy()
  return <Section id="projects" title={ui('sections.projects.heading')}>
    <div className="project-grid">{portfolio.projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
  </Section>
}

export function Skills({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text, t } = useCopy()
  return <Section id="skills" title={ui('sections.skills.heading')}>
    <p className="section-intro">{ui('skills.intro')}</p>
    <div className="skill-grid">
      {skillCategories.map((category) => {
        const skills = portfolio.skills.filter((skill) => skill.category === category)
        const evidence = [...new Set(skills.flatMap((skill) => skill.projectIds ?? []))][0]
        const project = evidence && projects.get(evidence)
        return <article className="skill-group" key={category}>
          <h3>{ui(`skills.${category}`)}</h3>
          <Tags values={skills.flatMap((skill) => skill.nameKey ? text(skill.nameKey) : technologies.get(skill.technologyId ?? '') ?? [])} />
          {project && <a className="text-link skill-evidence" href={`#project-${project.id}`} onClick={(event) => navigate(event, `project-${project.id}`)}>
            {t('actions.projectEvidence', { project: text(project.titleKey) })}
          </a>}
        </article>
      })}
    </div>
  </Section>
}
