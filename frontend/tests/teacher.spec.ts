import { expect, test } from '@playwright/test'

const locales = ['kk','ru','en'] as const
const names = { en: 'Boranov Daniyar', ru: 'Боранов Данияр', kk: 'Боранов Данияр' }
const projectHeading = { en: 'Selected projects', ru: 'Избранные проекты', kk: 'Таңдаулы жобалар' }
const regions = ['intro','education','subjects','activities','projects','plans','contact','privacy']

for (const width of [375,1440]) {
  test(`official markers, local assets and languages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    const badAssets: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
    page.on('response', response => { if (response.url().startsWith('http://127.0.0.1:4173/') && !response.ok()) badAssets.push(response.url()) })
    await page.goto('/#projects', { waitUntil: 'networkidle' })
    await expect(page.locator('meta[charset]')).toHaveAttribute('charset', /utf-8/i)
    await expect(page.locator('meta[name=viewport]')).toHaveAttribute('content', /width=device-width/)
    for (const locale of locales) {
      const button = page.getByTestId('lang-'+locale)
      await expect(button).toHaveText(locale.toUpperCase())
      // Preserve the focus requirement through real keyboard activation across engines.
      await button.focus()
      await page.keyboard.press('Space')
      await expect(button).toBeFocused()
      await expect(button).toHaveAttribute('aria-pressed','true')
      await expect(page.locator('html')).toHaveAttribute('lang',locale)
      await expect(page).toHaveTitle(new RegExp(names[locale]))
      await expect(page.locator('#projects-heading')).toHaveText(projectHeading[locale])
      await expect(page).toHaveURL(/#projects$/)
      await expect(page.locator('.project-card h3')).toHaveText(['Hotel Booking API', 'Pythoria', 'OqyAI', 'StudyHub'])
      // Optional empty activity categories must not expose development placeholders.
      await expect(page.locator('.activity-card')).toHaveCount(2)
      for (const marker of regions) {
        const region = page.locator(`[data-section="${marker}"]`)
        await expect(region).toHaveCount(1)
        await expect(region).toBeVisible()
        expect((await region.innerText()).trim().length).toBeGreaterThan(35)
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await page.getByTestId('theme').click()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
    const invalidImages = await page.locator('img').evaluateAll(images => images.filter(image =>
      !image.hasAttribute('alt') || (!(image.getAttribute('alt') ?? '').trim() && image.getAttribute('role') !== 'presentation' && image.getAttribute('aria-hidden') !== 'true')
    ).length)
    expect(invalidImages).toBe(0)
    const external = await page.locator('a[href]').evaluateAll(links => links.map(link => link.getAttribute('href')!).filter(href => !href.startsWith('#')))
    expect(external.every(href => href.startsWith('https://') || href.startsWith('mailto:'))).toBe(true)
    expect(errors).toEqual([])
    expect(badAssets).toEqual([])
    // This server serves files only. Fragment loading needed no route rewrites.
    const root = await page.request.get('/')
    expect(root.status()).toBe(200)
  })
}

test('375px menu marker opens visible navigation and escapes to its trigger', async ({ page }) => {
  await page.setViewportSize({width:375,height:812})
  await page.goto('/')
  const menu = page.getByTestId('menu')
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded','true')
  await page.locator('#compact-sections a[href="#education"]').click()
  await expect(page.locator('#education-heading')).toBeFocused()
  await menu.click()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded','false')
})
