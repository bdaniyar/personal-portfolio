import { expect, test } from '@playwright/test'

test('DEP-05 reconciles a system-theme change between the initial snapshot and subscription', async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.addInitScript(() => {
    const nativeMatchMedia = window.matchMedia.bind(window)
    let staleSnapshots = 2
    window.matchMedia = (query: string) => {
      const media = nativeMatchMedia(query)
      // Entry bootstrap and App initial state both precede the OS change.
      if (query === '(prefers-color-scheme: dark)' && staleSnapshots > 0) {
        staleSnapshots--
        Object.defineProperty(media, 'matches', { value: false })
      }
      return media
    }
  })
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  expect(await page.evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches)).toBe(true)
  expect(await page.evaluate(() => localStorage.getItem('portfolio.theme'))).toBeNull()
  await testInfo.attach('mount-theme-snapshot', { body: JSON.stringify({ systemDark: true, theme: await page.locator('html').getAttribute('data-theme'), explicitChoice: null }), contentType: 'application/json' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  // Reconciliation must never replace a real saved visitor choice.
  await page.evaluate(() => localStorage.setItem('portfolio.theme', 'light'))
  await page.reload()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})
