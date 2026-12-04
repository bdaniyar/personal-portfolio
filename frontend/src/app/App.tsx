import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { portfolio } from '@portfolio-data'
import type { Language } from '../content/model'
import { parseLanguage } from '../content/validation'
import { SiteHeader } from '../components/SiteHeader'
import { supportedCatalog, updateDocumentLanguage, useCopy } from '../i18n'
import { displayedSection, fragmentTarget, sectionForAnchor } from '../lib/navigation'
import type { AnchorHandler, SectionId } from '../lib/navigation'
import { readPreference, savePreference, parseTheme, systemTheme, systemThemeQuery } from '../lib/preferences'
import type { Theme } from '../lib/preferences'
import { About, Hero, Projects, Skills } from '../sections/ProfessionalSections'
import { Achievements, Contact, Education, Interests, Learning, Privacy, SiteFooter } from '../sections/BackgroundSections'

type Status = 'errors.preferencesNotSaved' | 'errors.languageUnavailable'

export function App() {
  const { ui, text, i18n } = useCopy()
  const language = parseLanguage(i18n.resolvedLanguage) ?? 'en'
  const [themeChoice, setThemeChoice] = useState<Theme | undefined>(() => parseTheme(readPreference('theme')))
  const [preferredTheme, setPreferredTheme] = useState(systemTheme)
  const [status, setStatus] = useState<Status>()
  const theme = themeChoice ?? preferredTheme
  const [current, setCurrent] = useState<SectionId>('home')
  const currentRef = useRef<SectionId>('home')
  const headerRef = useRef<HTMLElement>(null)
  const pendingSection = useRef<{ id: SectionId; top: number } | null>(null)
  const wordmarkKey = portfolio.profile?.wordmarkKey ?? portfolio.profile?.displayNameKey
  const wordmark = wordmarkKey ? text(wordmarkKey) : ui('meta.title')

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const query = window.matchMedia?.(systemThemeQuery)
    if (!query) return
    const update = () => setPreferredTheme(query.matches ? 'dark' : 'light')
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    const updateHeader = () => root.style.setProperty('--header-height', `${headerRef.current?.offsetHeight ?? 0}px`)
    updateHeader()
    const updateSection = () => {
      const section = displayedSection(headerRef.current?.offsetHeight ?? 0)
      currentRef.current = section
      setCurrent(section)
    }

    let frame = 0
    const trackScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateSection)
    }
    const resize = new ResizeObserver(() => {
      updateHeader()
      trackScroll()
    })
    if (headerRef.current) resize.observe(headerRef.current)

    fragmentTarget()?.scrollIntoView({ block: 'start' })
    updateSection()
    window.addEventListener('scroll', trackScroll, { passive: true })
    window.addEventListener('resize', trackScroll)
    window.addEventListener('hashchange', trackScroll)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', trackScroll)
      window.removeEventListener('resize', trackScroll)
      window.removeEventListener('hashchange', trackScroll)
    }
  }, [])

  useLayoutEffect(() => {
    updateDocumentLanguage(language)
    const previous = pendingSection.current
    pendingSection.current = null
    const section = previous && document.getElementById(previous.id)
    if (previous && section) {
      const shift = section.getBoundingClientRect().top - previous.top
      if (Math.abs(shift) > 2) window.scrollBy({ top: shift, behavior: 'instant' })
    }
  }, [language])

  async function changeLanguage(next: Language) {
    if (next === language) return
    if (!supportedCatalog(next)) {
      setStatus('errors.languageUnavailable')
      return
    }

    const anchor = document.getElementById(currentRef.current)
    if (anchor) pendingSection.current = { id: currentRef.current, top: anchor.getBoundingClientRect().top }
    await i18n.changeLanguage(next)
    setStatus(savePreference('locale', next) ? undefined : 'errors.preferencesNotSaved')
  }

  function changeTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setThemeChoice(next)
    setStatus(savePreference('theme', next) ? undefined : 'errors.preferencesNotSaved')
  }

  const navigate: AnchorHandler = (event, id) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    setStatus(undefined)
    const section = sectionForAnchor(id)
    if (section) {
      currentRef.current = section
      setCurrent(section)
    }
    const target = document.getElementById(id)
    if (id === 'main') {
      target?.focus({ preventScroll: true })
      return
    }
    const previousFocus = document.activeElement
    requestAnimationFrame(() => {
      const active = document.activeElement
      if (active !== previousFocus && active !== target && active !== document.body) return
      target?.querySelector<HTMLElement>('[data-section-heading]')?.focus({ preventScroll: true })
    })
  }

  return (
    <>
      <a className="skip-link button button-primary" href="#main" onClick={(event) => navigate(event, 'main')}>
        {ui('actions.skip')}
      </a>
      <SiteHeader wordmark={wordmark} current={current} language={language} theme={theme} onLanguage={changeLanguage}
        onTheme={changeTheme} onNavigate={navigate} headerRef={headerRef} />
      <div className="preference-status" role="status">{status && ui(status)}</div>
      <main id="main" tabIndex={-1}>
        <div className="shell">
          {portfolio.preview && <div className="preview-note">{text(portfolio.preview.noticeKey)}</div>}
          <Hero navigate={navigate} />
          <About />
          <Projects />
          <Skills navigate={navigate} />
          <Education locale={language} />
          <Learning navigate={navigate} />
          <Achievements locale={language} />
          <Interests />
        </div>
        <div className="closing">
          <div className="shell">
            <Contact navigate={navigate} />
            <Privacy />
          </div>
        </div>
      </main>
      <SiteFooter navigate={navigate} wordmark={wordmark} />
    </>
  )
}
