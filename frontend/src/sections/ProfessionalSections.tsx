import { portfolio } from '@portfolio-data'
import type { Project } from '../content/model'
import { skillCategories } from '../content/model'
import { useCopy } from '../i18n'
import type { AnchorHandler } from '../lib/navigation'
import { MediaFrame, PublicLink, Section, Tags } from '../components/PortfolioUi'
import { CircuitArt, Icon } from '../components/Visuals'

const technologies = new Map(portfolio.technologies.map((tech) => [tech.id, tech.name]))
const projects = new Map(portfolio.projects.map((project) => [project.id, project]))
const projectList = portfolio.featuredProjectId
  ? [...portfolio.projects.filter((project) => project.id === portfolio.featuredProjectId),
    ...portfolio.projects.filter((project) => project.id !== portfolio.featuredProjectId)]
  : portfolio.projects

export function Hero({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text } = useCopy()
  const profile = portfolio.profile
  const portrait = portfolio.media.find((asset) => asset.id === profile?.portraitId)

  return (
    <section data-section="intro" id="home" className="hero" aria-labelledby="home-heading">
      <div className="hero-copy">
        {profile && <p className="eyebrow">{text(profile.titleKey)}</p>}
        <h1 id="home-heading" tabIndex={-1} data-section-heading>
          {profile ? text(profile.displayNameKey) : ui('meta.title')}
        </h1>
        <p className="profile-location">{text('profile.location')}</p>
        <p className="hero-intro">{profile ? text(profile.introductionKey) : ui('meta.description')}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects" onClick={(event) => navigate(event, 'projects')}>
            {ui('actions.projects')}<Icon name="right" size={18} />
          </a>
          <a className="button button-secondary" href="#contact" onClick={(event) => navigate(event, 'contact')}>
            {ui('actions.contact')}
          </a>
        </div>
      </div>
      {portrait ? <MediaFrame key={portrait.id} asset={portrait} loading="eager" /> : <CircuitArt />}
    </section>
  )
}

export function About() {
  const { ui, text } = useCopy()
  const profile = portfolio.profile
  return (
    <Section id="about" title={ui('nav.about')} split className="about">
      {profile && (
        <>
          <p className="about-intro">{text(profile.aboutKey)}</p>
          <p>{text(profile.studySummaryKey)}</p>
          <Tags values={profile.focusKeys.map(text)} />
        </>
      )}
    </Section>
  )
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const { ui, text } = useCopy()
  const media = portfolio.media.find((asset) => asset.id === project.mediaId)
  const repo = portfolio.links.find((link) => link.id === project.repositoryLinkId)
  const demo = portfolio.links.find((link) => link.id === project.demoLinkId)
  const stack = project.technologyIds.flatMap((id) => {
    const technology = technologies.get(id)
    return technology ? [technology] : []
  })
  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`} id={`project-${project.id}`} aria-labelledby={`title-${project.id}`}>
      {media ? <MediaFrame key={media.id} asset={media} /> : featured && <CircuitArt variant="project" />}
      <div className="project-body">
        {project.status && <p className="project-status">{ui(`project.status.${project.status}`)}</p>}
        <h3 id={`title-${project.id}`} tabIndex={-1} data-section-heading>{text(project.titleKey)}</h3>
        <p className="project-summary">{text(project.summaryKey)}</p>
        <dl className="project-facts">
          <div><dt>{ui('project.purpose')}</dt><dd>{text(project.purposeKey)}</dd></div>
          <div><dt>{ui('project.contribution')}</dt><dd>{text(project.contributionKey)}</dd></div>
        </dl>
        {project.highlightKeys?.length ? <ul className="detail-list">{project.highlightKeys.map((key) => <li key={key}>{text(key)}</li>)}</ul> : null}
        <Tags values={stack} />
        {(repo || demo) && <div className="project-links"><PublicLink link={repo} /><PublicLink link={demo} /></div>}
      </div>
    </article>
  )
}

export function Projects() {
  const { ui } = useCopy()
  return (
    <Section id="projects" title={ui('sections.projects.heading')}>
      <div className={`project-grid ${portfolio.featuredProjectId ? 'project-grid--featured' : ''}`}>
        {projectList.map((project) => <ProjectCard key={project.id} project={project} featured={project.id === portfolio.featuredProjectId} />)}
      </div>
    </Section>
  )
}

export function Skills({ navigate }: { navigate: AnchorHandler }) {
  const { ui, text, t } = useCopy()
  return (
    <Section id="skills" title={ui('sections.skills.heading')} split>
      <p className="skill-intro">{ui('skills.intro')}</p>
      <div className="skill-grid">
        {skillCategories.map((category) => {
          const skills = portfolio.skills.filter((skill) => skill.category === category)
          if (!skills.length) return null
          return (
            <div className="skill-group" key={category}>
              <h3>{ui(`skills.${category}`)}</h3>
              <ul className="skill-list">
                {skills.map((skill) => (
                  <li key={skill.id}>
                    <span className="skill-name">{skill.nameKey ? text(skill.nameKey) : technologies.get(skill.technologyId ?? '')}</span>
                    {skill.summaryKey && <p>{text(skill.summaryKey)}</p>}
                    {skill.projectIds?.map((id) => {
                      const project = projects.get(id)
                      return project && (
                        <a className="text-link" key={id} href={`#project-${id}`} onClick={(event) => navigate(event, `project-${id}`)}>
                          {t('actions.projectEvidence', { project: text(project.titleKey) })}
                        </a>
                      )
                    })}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
