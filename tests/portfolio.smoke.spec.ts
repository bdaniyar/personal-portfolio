import { expect, test } from '@playwright/test'

const enTitle = 'Backend engineering portfolio'
const ruTitle = 'Портфолио бэкенд-разработчика'
const kkTitle = 'Бэкенд әзірлеуші портфолиосы'
const anchors = ['home', 'about', 'projects', 'skills', 'education', 'learning', 'achievements', 'interests', 'contact', 'privacy']
const directLinks = new Set(['home', 'projects', 'skills', 'education', 'contact'])

test('the static review renders, opens a direct fragment, and navigates each section', async ({ page }) => {
  const errors: string[] = []
  const external: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:4173/')) external.push(request.url())
  })

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#education')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page.locator('.wide-nav a[href="#education"]')).toHaveAttribute('aria-current', 'location')
  const education = page.locator('#education-heading')
  await expect(education).toBeInViewport()
  expect((await education.boundingBox())!.y).toBeGreaterThan((await page.locator('header').boundingBox())!.height)

  for (const anchor of anchors) {
    if (!directLinks.has(anchor)) await page.getByRole('button', { name: 'Sections' }).click()
    const nav = anchor === 'home' ? page.locator('.wordmark') : page.locator(`.wide-nav a[href="#${anchor}"]`)
    await nav.click()
    await expect(page).toHaveURL(new RegExp(`#${anchor}$`))
    await expect(page.locator(`#${anchor}-heading`)).toBeFocused()
    if (['projects', 'skills', 'education', 'contact'].includes(anchor)) {
      await expect(nav).toHaveAttribute('aria-current', 'location')
    }
  }

  await expect(page.getByRole('contentinfo')).toBeVisible()
  expect(errors).toEqual([])
  expect(external).toEqual([])
})

test('the small mobile menu supports skip, keyboard navigation, dismissal and heading focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.focus()
  await page.keyboard.press('Space')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.locator('#compact-sections a[href="#home"]')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')

  await page.keyboard.press('Enter')
  await page.locator('#compact-sections a[href="#learning"]').click()
  await expect(page).toHaveURL(/#learning$/)
  await expect(page.locator('#learning-heading')).toBeFocused()
  await expect(page.locator('#compact-sections')).toBeHidden()
})

test('all three languages update text and metadata, preserve the section and persist', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#learning')
  const selector = page.getByRole('combobox')
  const learning = page.locator('#learning-heading')
  await expect(learning).toHaveText('Learning portfolio')
  await selector.focus()

  for (const [lang, title, heading, description] of [
    ['ru', ruTitle, 'Учебное портфолио', /Студенческое портфолио/],
    ['kk', kkTitle, 'Оқу портфолиосы', /студент портфолиосы/],
    ['en', enTitle, 'Learning portfolio', /A student developer portfolio/],
  ] as const) {
    await selector.selectOption(lang)
    await expect(learning).toHaveText(heading)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', description)
    await expect(page).toHaveURL(/#learning$/)
    await expect(learning).toBeInViewport()
    await expect(selector).toBeFocused()
  }

  await selector.selectOption('ru')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
  await page.reload()
  await expect(selector).toHaveValue('ru')
  await expect(page).toHaveTitle(ruTitle)
  await page.goto('/')
  await expect(selector).toHaveValue('ru')
})

test('theme follows the system, remembers an explicit choice, and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

  const theme = page.getByRole('button', { name: 'Dark theme' })
  await expect(theme).toHaveAttribute('aria-pressed', 'true')
  await theme.focus()
  await page.keyboard.press('Space')
  await expect(theme).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  const duration = await page.getByRole('link', { name: 'View projects' }).evaluate((link) => getComputedStyle(link).transitionDuration)
  expect(duration.split(',').every((time) => time.trim() === '0s')).toBe(true)
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['portfolio.theme'])
})

test('invalid stored preference values use supported defaults', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('portfolio.locale', 'unexpected')
    localStorage.setItem('portfolio.theme', 'unexpected')
  })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.getByRole('combobox')).toHaveValue('en')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('combobox').selectOption('kk')
  await expect(page).toHaveTitle(kkTitle)
})

test('blocked storage keeps language and theme controls usable and localizes the status', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => { throw new DOMException('Storage blocked', 'SecurityError') },
    })
  })

  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('combobox').selectOption('kk')
  await expect(page.locator('html')).toHaveAttribute('lang', 'kk')
  await expect(page.getByRole('status')).toContainText('Баптау осы кіру кезінде')
  await page.getByRole('button', { name: 'Қараңғы тақырып' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  expect(errors).toEqual([])
})

test('content and controls fit from 320px to large desktop in every locale', async ({ page }) => {
  await page.goto('/')
  const languages = ['en', 'ru', 'kk']
  for (const width of [320, 390, 768, 1024, 1440, 1600]) {
    await page.setViewportSize({ width, height: 900 })
    for (const language of languages) {
      await page.getByRole('combobox').selectOption(language)
      await expect(page.locator('html')).toHaveAttribute('lang', language)
      const layout = await page.evaluate(() => {
        const selector = document.querySelector<HTMLSelectElement>('header select')!
        const style = getComputedStyle(selector)
        const measure = document.createElement('canvas').getContext('2d')!
        measure.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
        return {
          viewport: document.documentElement.clientWidth,
          page: document.documentElement.scrollWidth,
          selectedLabel: measure.measureText(selector.selectedOptions[0].text).width,
          labelSpace: selector.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
          controls: [...document.querySelectorAll('header button, header select')].flatMap((element) => {
            const box = element.getBoundingClientRect()
            return box.width && box.height ? [{ left: box.left, right: box.right, height: box.height }] : []
          }),
        }
      })
      expect(layout.page, `${width}px / ${language}`).toBe(layout.viewport)
      expect(layout.selectedLabel, `Locale label at ${width}px / ${language}`).toBeLessThanOrEqual(layout.labelSpace)
      for (const bounds of layout.controls) {
        expect(bounds.left).toBeGreaterThanOrEqual(0)
        expect(bounds.right).toBeLessThanOrEqual(width)
        expect(bounds.height).toBeGreaterThanOrEqual(44)
      }
    }
  }
})
