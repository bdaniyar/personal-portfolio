import { expect, test } from '@playwright/test'

const widths = [320, 375, 390, 768, 1024, 1440]
const locales = ['en', 'ru', 'kk'] as const
const themes = ['light', 'dark'] as const
const themeLabels = {
  en: { light: 'Switch to dark theme', dark: 'Switch to light theme' },
  ru: { light: 'Переключить на тёмную тему', dark: 'Переключить на светлую тему' },
  kk: { light: 'Қараңғы тақырыпқа ауысу', dark: 'Жарық тақырыпқа ауысу' },
}

for (const width of widths) {
  test(`refined grids, direct fragment and theme actions at ${width}px in every locale and theme`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#projects')
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const theme of themes) {
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        const control = page.getByTestId('theme')
        await expect(control).toHaveAccessibleName(themeLabels[locale][theme])
        await expect(control).toHaveAttribute('title', themeLabels[locale][theme])
        await expect(control.locator('svg')).toHaveAttribute('data-icon', theme === 'dark' ? 'sun' : 'moon')
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.locator('.circuit')).toHaveCount(0)
        await expect(page.locator('.project-card')).toHaveCount(4)
        await expect(page.locator('.skill-group')).toHaveCount(6)
        await expect(page.locator('.learning-grid article')).toHaveCount(6)
        await expect(page.locator('.activity-card')).toHaveCount(2)
        await expect(page.locator('.interest-card')).toHaveCount(4)
        await expect(page.locator('.contact-card')).toHaveCount(4)
        await expect(page.locator('.skill-group').first().locator('.tags li').first()).toHaveText('Python')
        for (const title of ['Decentrathon 6.0', 'Órleu Hack 2026']) {
          await expect(page.locator('[data-section=activities] h3', { hasText: title })).toHaveCount(1)
        }
        const layout = await page.evaluate(() => {
          const boxes = (selector: string) => [...document.querySelectorAll(selector)].map(item => {
            const box = item.getBoundingClientRect()
            return { x: box.x, y: box.y, width: box.width, height: box.height }
          })
          const heading = document.getElementById('projects-heading')!.getBoundingClientRect()
          const header = document.querySelector('header')!.getBoundingClientRect()
          return { page: document.documentElement.scrollWidth, heading: heading.y, headerBottom: header.bottom,
            projects: boxes('.project-card'), skills: boxes('.skill-group'), privacyFont: parseFloat(getComputedStyle(document.getElementById('privacy-heading')!).fontSize) }
        })
        expect(layout.page).toBe(width)
        expect(layout.heading, `${locale}/${theme} heading hidden by header`).toBeGreaterThanOrEqual(layout.headerBottom + 8)
        expect(layout.heading).toBeLessThan(250)
        for (const cards of [layout.projects, layout.skills]) {
          for (const card of cards) expect(card.x + card.width).toBeLessThanOrEqual(width)
          // CSS stretches cards to their row, without clipping translated content.
          for (const card of cards) for (const peer of cards.filter(item => Math.abs(item.y - card.y) < 2)) {
            expect(Math.abs(card.height - peer.height)).toBeLessThan(2)
          }
        }
        const projectColumns = layout.projects.filter(box => Math.abs(box.y - layout.projects[0].y) < 2).length
        const skillColumns = layout.skills.filter(box => Math.abs(box.y - layout.skills[0].y) < 2).length
        expect(projectColumns).toBe(width >= 640 ? 2 : 1)
        expect(skillColumns).toBe(width >= 1024 ? 3 : width >= 640 ? 2 : 1)
        expect(layout.privacyFont).toBeLessThanOrEqual(18)
        await expect(page.getByRole('contentinfo').locator('[data-section=privacy]')).toHaveCount(1)
      }
      // Revisit the actual direct fragment after the translated document has rendered.
      await page.reload()
      await expect(page.locator('#projects-heading')).toBeInViewport()
    }
  })
}

test('approved contact destinations, project links and keyboard actions stay usable', async ({ page }) => {
  await page.goto('/#contact')
  for (const href of ['https://github.com/bdaniyar', 'https://www.linkedin.com/in/bdaniyar/', 'https://t.me/brdaniyar', 'mailto:daniarboranov3@gmail.com']) {
    // Inspect native anchors without launching an email app or messaging another person.
    const anchor = page.locator(`.contact-card[href="${href}"]`)
    await expect(anchor).toHaveCount(1)
    await anchor.focus()
    await expect(anchor).toBeFocused()
    expect(await anchor.getAttribute('aria-label')).toBeTruthy()
  }
  await expect(page.locator('#project-oqyai a')).toHaveAttribute('href', 'https://github.com/bdaniyar/oqyai')
  await expect(page.locator('a[href*="onrender.com"]')).toHaveCount(0)
  await expect(page.locator('#project-studyhub a')).toHaveCount(0)
  await expect(page.locator('.project-card .project-links a')).toHaveCount(3)
})
