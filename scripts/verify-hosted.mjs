// Actual HTTPS verification only: this runner never starts a localhost substitute.
import { chromium, webkit } from '../frontend/node_modules/playwright/index.mjs'
import { expect } from '../frontend/node_modules/@playwright/test/index.mjs'
import { AxeBuilder } from '../frontend/node_modules/@axe-core/playwright/dist/index.mjs'
import { parseArgs } from 'node:util'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'

const { values } = parseArgs({ options: { url: { type: 'string' }, output: { type: 'string', default: '.private/test-evidence/phase05/hosted' } } })
if (!values.url) throw new Error('Pass the actual uploaded HTTPS URL with --url.')
const target = new URL(values.url)
if (target.protocol !== 'https:' || target.username || target.password || target.port || target.pathname !== '/' || target.search || target.hash || /^(localhost|127\.|\[::1\])/.test(target.hostname) || target.hostname.endsWith('.localhost')) {
  throw new Error('Use the real public HTTPS site root; no credentials, query, fragment or localhost fallback.')
}
const output = resolve(values.output)
mkdirSync(output, { recursive: true })
const manifest = JSON.parse(readFileSync(new URL('../docs/evidence/phase05/upload-package.json', import.meta.url)))
if (new URL(manifest.targetURL).origin !== target.origin) throw new Error('URL differs from the recorded owner deployment target.')
const catalogs = Object.fromEntries(['en', 'ru', 'kk'].map(locale => [locale, JSON.parse(readFileSync(new URL(`../frontend/src/i18n/locales/${locale}.json`, import.meta.url)))]))
const sections = ['home', 'about', 'projects', 'skills', 'education', 'learning', 'achievements', 'interests', 'contact', 'privacy']
const markers = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy']
const report = { date: new Date().toISOString(), url: target.href, sourceCommit: manifest.sourceCommit, method: 'Actual HTTPS browser contexts; no local server and no ignored certificate errors.', browsers: [], checks: [] }
const tabKey = (name, reverse = false) => `${name === 'webkit' && process.platform === 'darwin' ? 'Alt+' : ''}${reverse ? 'Shift+' : ''}Tab`
const check = async (browser, id, action) => {
  const started = Date.now()
  try { await action(); report.checks.push({ browser, id, status: 'PASS', durationMs: Date.now() - started }) }
  catch (error) { report.checks.push({ browser, id, status: 'FAIL', durationMs: Date.now() - started, error: String(error.message).replace(/\/Users\/[^\s]+/g, '[REDACTED_LOCAL_PATH]') }) }
  writeFileSync(join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n')
}
for (const name of ['chrome', 'webkit']) {
  const browser = await (name === 'chrome' ? chromium.launch({ channel: 'chrome' }) : webkit.launch())
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' })
  const page = await context.newPage()
  const requests = [], responses = [], errors = [], consoleErrors = [], failed = [], axe = []
  page.on('request', request => requests.push({ url: request.url(), type: request.resourceType() }))
  page.on('response', response => responses.push({ url: response.url(), status: response.status(), contentType: response.headers()['content-type'] ?? '' }))
  page.on('requestfailed', request => failed.push({ url: request.url(), failure: request.failure()?.errorText }))
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()) })
  const observation = { name, version: browser.version(), appLoaded: false }
  report.browsers.push(observation)
  try {
    await check(name, 'HOST-01 HTTPS portfolio identity and exact static upload', async () => {
      const response = await page.goto(target.href, { waitUntil: 'networkidle', timeout: 45_000 })
      expect(response?.ok()).toBe(true)
      observation.securityDetails = await response.securityDetails()
      await expect(page.locator('h1')).toHaveText('Boranov Daniyar', { timeout: 30_000 })
      expect(new URL(page.url()).origin).toBe(target.origin)
      await expect(page.locator('.preview-note, meta[name=robots][content*=noindex]')).toHaveCount(0)
      observation.staticFiles = []
      for (const [path, expected] of Object.entries(manifest.files)) {
        const actual = await page.evaluate(async path => {
          const resource = await fetch(new URL(path, location.origin), { credentials: 'same-origin', cache: 'no-store' })
          const data = await resource.arrayBuffer()
          const digest = await crypto.subtle.digest('SHA-256', data)
          return { status: resource.status, contentType: resource.headers.get('content-type') ?? '', bytes: data.byteLength, sha256: [...new Uint8Array(digest)].map(x => x.toString(16).padStart(2, '0')).join('') }
        }, path)
        observation.staticFiles.push({ path, ...actual })
        expect(actual.status, path).toBe(200)
        expect(actual.bytes, path).toBe(expected.bytes)
        expect(actual.sha256, path).toBe(expected.sha256)
        const mime = path.endsWith('.js') ? /(?:text|application)\/javascript/ : path.endsWith('.css') ? /text\/css/ : path.endsWith('.svg') ? /image\/svg\+xml/ : path.endsWith('.txt') ? /text\/plain/ : /text\/html/
        expect(actual.contentType, path).toMatch(mime)
      }
      observation.appLoaded = true
    })
    if (!observation.appLoaded) continue // Do not report UI success against a welcome/error/challenge page.
    await check(name, 'HOST-02 all ten direct fragments and header clearance', async () => {
      for (const id of sections) {
        await page.goto(new URL(`#${id}`, target).href)
        await page.reload()
        const heading = page.locator(`#${id}-heading`)
        await expect(heading).toBeInViewport()
        expect((await heading.boundingBox()).y).toBeGreaterThanOrEqual((await page.locator('header').boundingBox()).height)
        expect(new URL(page.url()).hash).toBe(`#${id}`)
      }
    })
    await check(name, 'HOST-03 KK RU EN, themes, markers, 320/375px and desktop', async () => {
      for (const width of [320, 375, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        for (const locale of ['kk', 'ru', 'en']) {
          await page.getByTestId(`lang-${locale}`).click()
          await expect(page.locator('html')).toHaveAttribute('lang', locale)
          await expect(page).toHaveTitle(catalogs[locale]['meta.title'])
          await expect(page.locator('meta[name=description]')).toHaveAttribute('content', catalogs[locale]['meta.description'])
          await expect(page.locator('h1')).toHaveText(locale === 'en' ? 'Boranov Daniyar' : 'Боранов Данияр')
          await expect(page.locator('.project-card h3')).toHaveText(['Hotel Booking API', 'Pythoria', 'OqyAI', 'StudyHub'])
          await page.goto(new URL('#home', target).href)
          const fragment = new URL(page.url()).hash
          for (const theme of ['light', 'dark']) {
            if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
            await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
            for (const marker of markers) {
              const region = page.locator(`[data-section=${marker}]`)
              await expect(region).toHaveCount(1)
              expect((await region.innerText()).trim().length).toBeGreaterThan(35)
            }
            expect(new URL(page.url()).hash).toBe(fragment)
            // Capture the selected theme after its color transitions finish.
            await page.evaluate(async () => {
              await new Promise(resolve => requestAnimationFrame(resolve))
              await Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => undefined)))
            })
            await page.screenshot({ path: join(output, `${name}-${width}-${locale}-${theme}.png`) })
          }
        }
      }
      expect(await page.locator('body').innerText()).not.toMatch(/OWNER_INPUT_REQUIRED|REVIEW_REQUIRED|Lorem ipsum|content\.unavailable/)
    })
    await check(name, 'HOST-04 native menu traversal, focus exit, Escape and pointer navigation', async () => {
      for (const width of [320, 375, 1440]) {
        await page.setViewportSize({ width, height: 900 }); await page.goto(target.href)
        await expect(page.locator('h1')).toBeVisible()
        if (width === 320) {
          await page.reload(); await expect(page.locator('h1')).toBeVisible()
          await page.keyboard.press(tabKey(name)); await expect(page.locator('.skip-link')).toBeFocused()
          await page.keyboard.press('Enter'); await expect(page.locator('main')).toBeFocused()
        }
        const compact = width !== 1440
        const trigger = compact ? page.getByTestId('menu') : page.locator('[aria-controls=wide-sections]')
        const panel = page.locator(compact ? '#compact-sections' : '#wide-sections')
        await trigger.focus(); await page.keyboard.press('Space')
        const links = panel.locator('a')
        for (let index = 0; index < await links.count(); index++) {
          await page.keyboard.press(tabKey(name)); await expect(links.nth(index)).toBeFocused()
        }
        await page.keyboard.press(tabKey(name))
        await expect(compact ? page.locator('.hero-actions a[href="#projects"]') : page.getByTestId('lang-en')).toBeFocused()
        await expect(panel).toBeHidden()
        await trigger.focus(); await page.keyboard.press('Space'); await page.keyboard.press(tabKey(name, true))
        await expect(compact ? page.getByTestId('theme') : page.locator('.primary-links a').last()).toBeFocused()
        await expect(panel).toBeHidden()
        await trigger.focus(); await page.keyboard.press('Space'); await page.keyboard.press('Escape')
        await expect(trigger).toBeFocused(); await expect(panel).toBeHidden()
        await page.keyboard.press('Space'); await panel.locator('a[href="#learning"]').click()
        await expect(page.locator('#learning-heading')).toBeFocused(); await expect(panel).toBeHidden()
      }
    })
    await check(name, 'HOST-05 persistence and sampled hosted accessibility', async () => {
      await page.getByTestId('lang-ru').click()
      if (await page.locator('html').getAttribute('data-theme') !== 'dark') await page.getByTestId('theme').click()
      await page.reload(); await expect(page.locator('html')).toHaveAttribute('lang', 'ru'); await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
      for (const [width, locale, theme] of [[1440, 'en', 'light'], [375, 'ru', 'dark'], [320, 'kk', 'light']]) {
        await page.setViewportSize({ width, height: 900 }); await page.getByTestId(`lang-${locale}`).click()
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        await page.evaluate(async () => { await new Promise(resolve => requestAnimationFrame(resolve)); await Promise.all(document.getAnimations().map(a => a.finished.catch(() => undefined))) })
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        axe.push({ width, locale, theme, violations: result.violations, incomplete: result.incomplete.map(x => x.id) })
        expect(result.violations).toEqual([])
      }
    })
    await check(name, 'HOST-07 denied storage keeps localized controls usable', async () => {
      const blocked = await browser.newContext({ colorScheme: 'light', storageState: await context.storageState() })
      try {
        await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', { get: () => { throw new DOMException('Storage blocked', 'SecurityError') } }))
        const visit = await blocked.newPage(), failures = []
        visit.on('pageerror', error => failures.push(error.message))
        await visit.goto(target.href, { waitUntil: 'networkidle' })
        await expect(visit.locator('h1')).toHaveText('Boranov Daniyar')
        await visit.getByTestId('lang-kk').click()
        await expect(visit.locator('html')).toHaveAttribute('lang', 'kk')
        await expect(visit.getByRole('status')).toHaveText(catalogs.kk['errors.preferencesNotSaved'])
        await visit.getByTestId('theme').click()
        await expect(visit.locator('html')).toHaveAttribute('data-theme', 'dark')
        expect(failures).toEqual([])
      } finally { await blocked.close() }
    })
    await check(name, 'HOST-06 actual network storage cookies and localized privacy', async () => {
      // Repeated document replacement may cancel Chrome's background favicon request.
      // Keep those events; verify the ordinary privacy visit independently and strictly.
      observation.navigationCancelledFavicons = failed.filter(r => r.url === new URL('favicon.svg', target).href && r.failure === 'net::ERR_ABORTED')
      expect(failed.filter(r => !observation.navigationCancelledFavicons.includes(r))).toEqual([])
      expect(errors).toEqual([]); expect(consoleErrors).toEqual([])
      expect(responses.filter(r => r.status >= 400)).toEqual([])
      const privacy = await browser.newContext({ viewport: { width: 375, height: 900 }, colorScheme: 'light' })
      try {
        const visit = await privacy.newPage(), network = { requests: [], responses: [], failed: [], errors: [], consoleErrors: [] }
        visit.on('request', r => network.requests.push({ url: r.url(), type: r.resourceType() }))
        visit.on('response', r => network.responses.push({ url: r.url(), status: r.status() }))
        visit.on('requestfailed', r => network.failed.push({ url: r.url(), failure: r.failure()?.errorText }))
        visit.on('pageerror', e => network.errors.push(e.message))
        visit.on('console', m => { if (m.type() === 'error') network.consoleErrors.push(m.text()) })
        await visit.goto(target.href, { waitUntil: 'networkidle' })
        await expect(visit.locator('h1')).toHaveText('Boranov Daniyar')
        for (const locale of ['en', 'ru', 'kk']) {
          await visit.getByTestId(`lang-${locale}`).click()
          await expect(visit.locator('[data-section=privacy]')).toContainText(catalogs[locale]['privacy.hosting'])
        }
        await visit.getByTestId('theme').click()
        observation.storage = await visit.evaluate(() => ({ localKeys: Object.keys(localStorage).sort(), sessionKeys: Object.keys(sessionStorage).sort() }))
        expect(observation.storage.localKeys).toEqual(['portfolio.locale', 'portfolio.theme'])
        expect(observation.storage.sessionKeys).toEqual([])
        observation.cookies = (await privacy.cookies()).map(({ name, domain, secure, httpOnly, sameSite }) => ({ name, domain, secure, httpOnly, sameSite }))
        observation.scriptSources = await visit.locator('script[src]').evaluateAll(nodes => nodes.map(n => n.src))
        observation.stableFavicon = await visit.evaluate(async () => {
          const r = await fetch('/favicon.svg', { cache: 'no-store' }), data = await r.arrayBuffer(), hash = await crypto.subtle.digest('SHA-256', data)
          return { status: r.status, bytes: data.byteLength, sha256: [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, '0')).join('') }
        })
        expect(observation.stableFavicon.status).toBe(200)
        expect(observation.stableFavicon.sha256).toBe(manifest.files['favicon.svg'].sha256)
        await visit.waitForLoadState('networkidle')
        observation.privacyNetwork = network
        observation.externalRequests = network.requests.filter(r => new URL(r.url).origin !== target.origin)
        expect(observation.externalRequests).toEqual([])
        expect(network.requests.every(r => r.url.startsWith('https://'))).toBe(true)
        expect(network.failed).toEqual([]); expect(network.errors).toEqual([]); expect(network.consoleErrors).toEqual([])
        expect(network.responses.filter(r => r.status >= 400)).toEqual([])
        await expect(visit.locator('form, input[type=password]')).toHaveCount(0)
        // Technical host cookies are observed separately, never described as app-written preferences.
        observation.providerReviewRequired = observation.cookies.some(c => c.name !== '__test') || observation.scriptSources.some(src => !Object.keys(manifest.files).some(path => src === new URL(path, target).href))
        expect(observation.providerReviewRequired, 'Unexpected provider resource/cookie needs factual review').toBe(false)
      } finally { await privacy.close() }
    })
  } finally {
    writeFileSync(join(output, `${name}-observations.json`), JSON.stringify({ ...observation, requests, responses, failed, errors, consoleErrors, axe }, null, 2) + '\n')
    await context.close(); await browser.close()
  }
}
report.complete = report.browsers.every(b => b.appLoaded) && report.checks.length === 14 && report.checks.every(c => c.status === 'PASS')
writeFileSync(join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ complete: report.complete, passed: report.checks.filter(c => c.status === 'PASS').length, failed: report.checks.filter(c => c.status === 'FAIL').length, output }, null, 2))
if (!report.complete) process.exitCode = 1
