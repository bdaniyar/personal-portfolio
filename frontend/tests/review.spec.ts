import { test, expect } from '@playwright/test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { Learning } from '../src/sections/BackgroundSections'
import { VerifiedDate } from '../src/components/PortfolioUi'
import { portfolio, catalogs } from '../src/content/public-data'
import { validateContent } from '../src/content/validation'
import type { Language, LearningEntry } from '../src/content/model'
import { tabKey } from './helpers/keyboard'

const locales: Language[] = ['en', 'ru', 'kk']

for (const width of [375, 1440]) {
  test(`IR-044-01 keyboard leaving the disclosure closes its overlay at ${width}px`, async ({ page, browserName }, testInfo) => {
    const observations = []
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const compact = width === 375
    const trigger = compact ? page.getByTestId('menu') : page.locator('[aria-controls=wide-sections]')
    const panel = page.locator(compact ? '#compact-sections' : '#wide-sections')
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const theme of ['light', 'dark']) {
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        await trigger.focus()
        await page.keyboard.press('Space')
        const links = panel.locator('a')
        for (let index = 0; index < await links.count(); index++) {
          await page.keyboard.press(tabKey(browserName))
          await expect(links.nth(index)).toBeFocused()
          await expect(trigger).toHaveAttribute('aria-expanded', 'true')
        }
        await page.keyboard.press(tabKey(browserName))
        const next = compact ? page.locator('.hero-actions a[href="#projects"]') : page.getByTestId('lang-en')
        await expect(next).toBeFocused()
        await expect(trigger).toHaveAttribute('aria-expanded', 'false')
        await expect(panel).toBeHidden()
        expect(await next.evaluate(element => {
          const box = element.getBoundingClientRect()
          return element.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))
        })).toBe(true)
        await trigger.focus()
        await page.keyboard.press('Enter')
        await page.keyboard.press(tabKey(browserName, true))
        await expect(compact ? page.getByTestId('theme') : page.locator('.primary-links a').last()).toBeFocused()
        await expect(panel).toBeHidden()
        await trigger.focus()
        await page.keyboard.press('Space')
        await page.keyboard.press('Escape')
        await expect(trigger).toBeFocused()
        await expect(panel).toBeHidden()
        // Switching from keyboard to pointer must not dismiss before WebKit dispatches click.
        await page.keyboard.press('Space')
        await panel.locator('a[href="#learning"]').click()
        await expect(page).toHaveURL(/#learning$/)
        await expect(page.locator('#learning-heading')).toBeFocused()
        await expect(panel).toBeHidden()
        observations.push({ locale, theme, width, internalTabPreserved: true, forwardExitVisible: true, reverseExitClosed: true, escapeFocusPreserved: true, keyboardToPointerNavigation: true })
        await page.goto('/')
      }
    }
    await testInfo.attach('disclosure-focus-exits', { body: JSON.stringify(observations), contentType: 'application/json' })
  })
}

test('IR-044-02 every supported learning status renders exactly once in an isolated fixture', async ({ page }) => {
  const original = portfolio.learning
  const fixture: LearningEntry[] = (['completed', 'learning-area', 'current'] as const).map((status, index) => ({
    ...original[index], id: `fixture-learning-${index}`, status,
  }))
  try {
    for (const locale of locales) {
      const i18n = createInstance()
      await i18n.init({ lng: locale, resources: { [locale]: { translation: catalogs[locale] } }, keySeparator: false, interpolation: { escapeValue: false } })
      const render = () => renderToStaticMarkup(createElement(I18nextProvider, { i18n }, createElement(Learning)))
      // In-memory render fixture only: no owner records, files or production assets change.
      portfolio.learning = fixture
      expect(validateContent(portfolio, catalogs, true)).toEqual([])
      await page.setContent(render())
      await expect(page.locator('.learning-grid article')).toHaveCount(3)
      await expect(page.locator('.group-heading').first()).toHaveText(catalogs[locale]['learning.status.completed'])
      for (const entry of fixture) await expect(page.getByRole('heading', { name: catalogs[locale][entry.titleKey], exact: true })).toHaveCount(1)
      portfolio.learning = original
      await page.setContent(render())
      await expect(page.locator('.learning-group')).toHaveCount(2)
      await expect(page.locator('.learning-group').first().locator('article')).toHaveCount(4)
      await expect(page.locator('.learning-group').last().locator('article')).toHaveCount(2)
      await expect(page.locator('.learning-grid h4')).toHaveText(original.map(entry => catalogs[locale][entry.titleKey]))
    }
  } finally {
    portfolio.learning = original
  }
})

test('IR-044-05 impossible calendar dates fail the gate and never normalize into another date', async () => {
  const issuesFor = (value: string) => validateContent({ ...portfolio, education: portfolio.education.map((entry, index) => index === 0 ? { ...entry, startDate: value } : entry) }, catalogs, true)
  const issue = `Invalid calendar date: ${portfolio.education[0].id}.startDate.`
  for (const value of ['2026-02-31', '2025-02-29', '1900-02-29', '2026-04-31', '2026-13-01', '2026-00-01', '2026-01-00', 'not-a-date', '2026-2-01']) {
    expect(renderToStaticMarkup(createElement(VerifiedDate, { value, locale: 'en' }))).toBe('')
    expect(issuesFor(value)).toContain(issue)
  }
  for (const value of ['2024', '2028', '2024-02-29', '2000-02-29', '2026-04-30']) {
    expect(renderToStaticMarkup(createElement(VerifiedDate, { value, locale: 'kk' }))).toMatch(new RegExp(`datetime="${value}"`, 'i'))
    expect(issuesFor(value)).toEqual([])
  }
})
