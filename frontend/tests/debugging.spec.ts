import { expect, test } from '@playwright/test'
import { tabKey } from './helpers/keyboard'

const locales = ['en', 'ru', 'kk'] as const
const themes = ['light', 'dark'] as const

test('DEF-041-01 enlarged text keeps header tools visible and navigation usable', async ({ page, browserName }, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const observations = []
  for (const locale of locales) {
    await page.getByTestId(`lang-${locale}`).click()
    for (const theme of themes) {
      if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
      await expect(page.locator('.wide-nav')).toBeHidden()
      await expect(page.getByTestId('menu')).toBeVisible()
      const layout = await page.evaluate(() => {
        const box = (item: Element) => {
          const rect = item.getBoundingClientRect()
          return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height }
        }
        return {
          rootFont: getComputedStyle(document.documentElement).fontSize,
          viewport: innerWidth, scrollWidth: document.documentElement.scrollWidth,
          tools: [...document.querySelectorAll('.wordmark, header button')].filter(item => item.getBoundingClientRect().width > 0).map(box),
        }
      })
      expect(layout.rootFont).toBe('32px')
      expect(layout.scrollWidth).toBe(1280)
      for (const bounds of layout.tools) {
        expect(bounds.left).toBeGreaterThanOrEqual(0)
        expect(bounds.right).toBeLessThanOrEqual(1280)
        expect(bounds.height).toBeGreaterThanOrEqual(44)
      }
      const ordered = [...layout.tools].sort((a, b) => a.left - b.left)
      for (let index = 1; index < ordered.length; index++) expect(ordered[index].left).toBeGreaterThanOrEqual(ordered[index - 1].right)
      // Real keyboard activation; the enlarged language and theme controls stay usable.
      await page.getByTestId(`lang-${locale}`).focus()
      await page.keyboard.press('Space')
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      const menu = page.getByTestId('menu')
      await menu.focus(); await page.keyboard.press('Enter')
      await expect(menu).toHaveAttribute('aria-expanded', 'true')
      await page.keyboard.press(tabKey(browserName))
      await expect(page.locator('#compact-sections a[href="#home"]')).toBeFocused()
      await page.keyboard.press('Escape')
      await expect(menu).toBeFocused()
      await page.keyboard.press('Space')
      await page.locator('#compact-sections a[href="#projects"]').click()
      await expect(page.locator('#projects-heading')).toBeFocused()
      const heading = await page.locator('#projects-heading').boundingBox()
      const header = await page.locator('header').boundingBox()
      expect(heading!.y).toBeGreaterThanOrEqual(header!.height)
      observations.push({ locale, theme, ...layout })
      await testInfo.attach(`enlarged-${locale}-${theme}`, { body: await page.screenshot(), contentType: 'image/png' })
      await page.evaluate(() => { document.documentElement.style.fontSize = '' })
    }
  }
  await testInfo.attach('enlarged-header-bounds', { body: JSON.stringify(observations, null, 2), contentType: 'application/json' })
})

test('COMP-041-01 native platform keyboard traverses skip, preferences and menu without forced focus', async ({ page, browserName }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/')
  const tab = tabKey(browserName)
  const reverse = tabKey(browserName, true)
  const observations = []
  await page.keyboard.press(tab)
  await expect(page.locator('.skip-link')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.reload()
  for (const selector of ['.skip-link', '.wordmark', '[data-testid=lang-en]', '[data-testid=lang-ru]', '[data-testid=lang-kk]', '[data-testid=theme]', '[data-testid=menu]']) {
    await page.keyboard.press(tab)
    const target = page.locator(selector)
    await expect(target).toBeFocused()
    expect(await target.evaluate(item => getComputedStyle(item).outlineStyle)).toBe('solid')
    const locale = await target.getAttribute('lang')
    if (locale) {
      await page.keyboard.press('Space')
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(target).toBeFocused()
    }
    observations.push({ selector, key: tab })
  }
  const menu = page.getByTestId('menu')
  await page.keyboard.press(reverse)
  await expect(page.getByTestId('theme')).toBeFocused()
  await page.keyboard.press('Space')
  await expect(page.getByTestId('theme')).toBeFocused()
  await page.keyboard.press(tab)
  await expect(menu).toBeFocused()
  await page.keyboard.press('Space')
  await page.keyboard.press(tab)
  await expect(page.locator('#compact-sections a[href="#home"]')).toBeFocused()
  await page.keyboard.press(tab)
  await expect(page.locator('#compact-sections a[href="#about"]')).toBeFocused()
  await page.keyboard.press(reverse)
  await expect(page.locator('#compact-sections a[href="#home"]')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  for (let index = 0; index < 6; index++) await page.keyboard.press(tab)
  await expect(page.locator('#compact-sections a[href="#learning"]')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#learning-heading')).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await testInfo.attach('native-keyboard-path', { body: JSON.stringify({ browserName, platform: process.platform, tab, reverse, observations }, null, 2), contentType: 'application/json' })
})

test('DEF-041-02 actual Home anchor meets 44px target at all supported widths', async ({ page }, testInfo) => {
  const observations = []
  for (const width of [320, 375, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const theme of themes) {
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        const bounds = await page.locator('.wordmark').boundingBox()
        expect(bounds!.width).toBeGreaterThanOrEqual(44)
        expect(bounds!.height).toBeGreaterThanOrEqual(44)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        await page.goto('/#contact')
        await page.locator('.wordmark').focus(); await page.keyboard.press('Enter')
        await expect(page.locator('#home-heading')).toBeFocused()
        observations.push({ width, locale, theme, home: bounds })
      }
    }
  }
  await testInfo.attach('home-target-bounds', { body: JSON.stringify(observations, null, 2), contentType: 'application/json' })
})
