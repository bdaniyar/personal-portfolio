import { useEffect, useRef, useState } from 'react'
import type { FocusEvent, RefObject } from 'react'
import { languages } from '../content/model'
import type { Language } from '../content/model'
import { useCopy } from '../i18n'
import { sectionIds } from '../lib/navigation'
import type { AnchorHandler, SectionId } from '../lib/navigation'
import type { Theme } from '../lib/preferences'
import { Icon } from './Visuals'

const primary: SectionId[] = ['projects', 'skills', 'education', 'contact']
const secondary = sectionIds.filter((id) => id !== 'home' && !primary.includes(id))
const languageNames = { en: 'English', ru: 'Русский', kk: 'Қазақша' }

interface HeaderProps {
  wordmark: string
  current: SectionId
  language: Language
  theme: Theme
  onLanguage: (language: Language) => void
  onTheme: () => void
  onNavigate: AnchorHandler
  headerRef: RefObject<HTMLElement | null>
}

export function SiteHeader({ wordmark, current, language, theme, onLanguage, onTheme, onNavigate, headerRef }: HeaderProps) {
  const { ui } = useCopy()
  const [menu, setMenu] = useState<'wide' | 'compact' | null>(null)
  const wideTrigger = useRef<HTMLButtonElement>(null)
  const compactTrigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menu) return
    const trigger = menu === 'wide' ? wideTrigger.current : compactTrigger.current

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setMenu(null)
      trigger?.focus()
    }
    const closeOnOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenu(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutside)
    // Observe only the open menu's trigger. CSS remains the source of layout mode.
    const layout = new ResizeObserver(() => {
      if (!trigger?.getClientRects().length) setMenu(null)
    })
    if (trigger) layout.observe(trigger)

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutside)
      layout.disconnect()
    }
  }, [menu, headerRef])

  const anchor: AnchorHandler = (event, id) => {
    setMenu(null)
    onNavigate(event, id)
  }

  const closeOnFocusLeave = (event: FocusEvent<HTMLElement>) => {
    // WebKit pointer activation can blur to null before a link's click. Let navigation
    // handle that event; dismiss here only when focus actually moves outside the scope.
    if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setMenu(null)
  }

  const links = (ids: readonly SectionId[]) => ids.map((id) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={(event) => anchor(event, id)}>
        {ui(`nav.${id}`)}
      </a>
    </li>
  ))

  return (
    <header className="site-header" ref={headerRef}>
      <div className="shell header-inner flex items-center justify-between">
        <a className="wordmark" href="#home" aria-label={`${wordmark} · ${ui('nav.home')}`} onClick={(event) => anchor(event, 'home')}>
          <span className="wordmark-icon" aria-hidden="true">BD</span>
          <span className="wordmark-name">{wordmark}</span>
        </a>
        <nav className="wide-nav" aria-label={ui('nav.label')}>
          <ul className="primary-links">{links(primary)}</ul>
          <div className="nav-disclosure" onBlur={closeOnFocusLeave}>
            <button className="control disclosure-button" type="button" ref={wideTrigger} aria-expanded={menu === 'wide'} aria-controls="wide-sections"
              onClick={() => setMenu(menu === 'wide' ? null : 'wide')}>
              <span>{ui('nav.sections')}</span><Icon name="down" size={16} />
            </button>
            <ul className="nav-panel wide-panel" id="wide-sections" hidden={menu !== 'wide'}>{links(secondary)}</ul>
          </div>
        </nav>
        <div className="header-tools flex items-center">
          <div className="language-control" role="group" aria-label={ui('controls.language.label')}>
            {languages.map((code) => (
              <button className="language-button" type="button" key={code} data-testid={`lang-${code}`}
                lang={code} title={languageNames[code]} aria-pressed={language === code}
                onClick={() => onLanguage(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
          <button className="control theme-control" type="button" data-testid="theme"
            aria-label={ui(theme === 'dark' ? 'controls.theme.toLight' : 'controls.theme.toDark')}
            title={ui(theme === 'dark' ? 'controls.theme.toLight' : 'controls.theme.toDark')} onClick={onTheme}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <nav className="compact-nav" aria-label={ui('nav.label')} onBlur={closeOnFocusLeave}>
            <button className="control disclosure-button" type="button" ref={compactTrigger} aria-expanded={menu === 'compact'} data-testid="menu" aria-controls="compact-sections" aria-label={ui('nav.menu')}
              onClick={() => setMenu(menu === 'compact' ? null : 'compact')}>
              <Icon name={menu === 'compact' ? 'close' : 'menu'} size={18} /><span className="compact-menu-label">{ui('nav.menu')}</span>
            </button>
            <ul className="nav-panel compact-panel" id="compact-sections" hidden={menu !== 'compact'}>{links(sectionIds)}</ul>
          </nav>
        </div>
      </div>
    </header>
  )
}
