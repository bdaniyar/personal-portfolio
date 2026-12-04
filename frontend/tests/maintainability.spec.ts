import { expect, test } from '@playwright/test'

const locales = ['en', 'ru', 'kk'] as const
const themes = ['light', 'dark'] as const

for (const change of ['text size', 'viewport', 'container size'] as const) {
  test(`RF-043-01 open menus follow rendered navigation mode across ${change} changes`, async ({ page }, testInfo) => {
    const observations = []
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const wide = page.locator('[aria-controls=wide-sections]')
    const compact = page.getByTestId('menu')
    const setCompact = async (value: boolean) => {
      if (change === 'text size') await page.evaluate(value => { document.documentElement.style.fontSize = value ? '200%' : '' }, value)
      if (change === 'viewport') await page.setViewportSize({ width: value ? 375 : 1440, height: 900 })
      if (change === 'container size') await page.locator('header').evaluate((header, value) => { header.style.width = value ? '1000px' : '' }, value)
      await expect(value ? compact : wide).toBeVisible()
    }
    const expectClosed = async () => {
      await expect(wide).toHaveAttribute('aria-expanded', 'false')
      await expect(compact).toHaveAttribute('aria-expanded', 'false')
      await expect(page.locator('#wide-sections')).toBeHidden()
      await expect(page.locator('#compact-sections')).toBeHidden()
    }
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const theme of themes) {
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        await wide.click()
        await expect(wide).toHaveAttribute('aria-expanded', 'true')
        await setCompact(true)
        await expectClosed()
        await setCompact(false)
        await expectClosed() // Hidden menus must not reopen on return to their mode.
        await setCompact(true)
        await compact.click()
        await expect(compact).toHaveAttribute('aria-expanded', 'true')
        await setCompact(false)
        await expectClosed()
        await setCompact(true)
        await expectClosed()
        await compact.focus(); await page.keyboard.press('Space')
        await page.keyboard.press('Escape')
        await expect(compact).toBeFocused()
        await expectClosed()
        await setCompact(false)
        // Resizing within one mode preserves an intentionally open disclosure.
        await wide.click()
        await page.setViewportSize({ width: 1450, height: 900 })
        await expect(wide).toHaveAttribute('aria-expanded', 'true')
        await page.keyboard.press('Escape')
        await expect(wide).toBeFocused()
        await expectClosed()
        await page.setViewportSize({ width: 1440, height: 900 })
        observations.push({ locale, theme, change, bothDirectionsClosed: true, noReopenOnReturn: true, sameModePreserved: true, escapeFocusPreserved: true })
      }
    }
    await testInfo.attach('rendered-mode-transitions', { body: JSON.stringify(observations, null, 2), contentType: 'application/json' })
  })
}
