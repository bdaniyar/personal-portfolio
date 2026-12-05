import { test, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { portfolio, catalogs } from '../src/content/public-data'
import { validateContent } from '../src/content/validation'
import { safeDestination } from '../src/lib/destinations'
import { tabKey } from './helpers/keyboard'

const locales = ['en', 'ru', 'kk'] as const
const anchors = ['home', 'about', 'projects', 'skills', 'education', 'learning', 'achievements', 'interests', 'contact', 'privacy']
const origin = 'http://127.0.0.1:4173'

// Expected facts come from the owner's confirmed content direction, not from app fixtures.
const education = {
  en: ['Kazakh-British Technical University (KBTU)', 'Information System', 'Gymnasium No. 140 named after Mukagali Makataev'],
  ru: ['Казахстанско-Британский технический университет (КБТУ)', 'Информационные системы', 'Гимназия №140 имени Мукагали Макатаева'],
  kk: ['Қазақстан-Британ техникалық университеті (ҚБТУ)', 'Ақпараттық жүйелер', 'Мұқағали Мақатаев атындағы №140 гимназия'],
}
const learning = {
  en: ['Algorithms and Data Structures', 'Database Systems', 'Object-Oriented Programming', 'Computer Networks', 'Software Engineering', 'Introduction to Machine Learning'],
  ru: ['Алгоритмы и структуры данных', 'Базы данных', 'Объектно-ориентированное программирование', 'Компьютерные сети', 'Программная инженерия', 'Введение в машинное обучение'],
  kk: ['Алгоритмдер және деректер құрылымдары', 'Дерекқор жүйелері', 'Объектіге бағытталған бағдарламалау', 'Компьютерлік желілер', 'Бағдарламалық инженерия', 'Машиналық оқуға кіріспе'],
}

for (const width of [1440, 320, 375, 390]) {
  test(`TC-01 navigation, direct fragments and keyboard focus at ${width}px in all locales`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const id of anchors) {
        // Native fragment load, followed by activation through the real header.
        await page.goto(`/#${id}`)
        const heading = page.locator(`#${id}-heading`)
        await expect(heading).toBeInViewport()
        const bounds = await heading.boundingBox()
        const header = await page.locator('header').boundingBox()
        expect(bounds!.y).toBeGreaterThanOrEqual(header!.height)
        if (width < 1280) {
          await page.getByTestId('menu').click()
          await page.locator(`#compact-sections a[href="#${id}"]`).click()
        } else if (id === 'home') {
          await page.locator('.wordmark').click()
        } else {
          const link = page.locator(`.wide-nav a[href="#${id}"]`)
          if (!await link.isVisible()) await page.locator('[aria-controls=wide-sections]').click()
          await link.click()
        }
        await expect(heading).toBeFocused()
        await expect(page).toHaveURL(new RegExp(`#${id}$`))
      }
    }
  })
}

test('TC-02 home and TC-03 exact owner education facts in every locale', async ({ page }, testInfo) => {
  const observations = []
  await page.goto('/')
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      await page.goto('/#home')
      await expect(page.locator('h1')).toHaveText(locale === 'en' ? 'Boranov Daniyar' : 'Боранов Данияр')
      await expect(page.locator('.hero .eyebrow')).toHaveText('Python Backend Developer')
      await expect(page.locator('.hero-intro')).toBeVisible()
      for (const value of education[locale]) await expect(page.locator('#education')).toContainText(value)
      await expect(page.locator('#education time')).toHaveText(['2024', '2028'])
      observations.push({ width, locale, education: await page.locator('#education').innerText(), title: await page.title() })
    }
  }
  await testInfo.attach('owner-education-facts', { body: JSON.stringify(observations, null, 2), contentType: 'application/json' })
})

test('TC-04 selected learning, participation, hobbies and future plans match the owner scope', async ({ page }, testInfo) => {
  const observations = []
  await page.goto('/')
  for (const locale of locales) {
    await page.getByTestId(`lang-${locale}`).click()
    await expect(page.locator('.learning-grid h4')).toHaveText(learning[locale])
    await expect(page.locator('.learning-group').first().locator('article')).toHaveCount(4)
    await expect(page.locator('.learning-group').last().locator('h4')).toHaveText(learning[locale].slice(4))
    await expect(page.locator('.activity-card h3')).toHaveText(['Decentrathon 6.0', 'Órleu Hack 2026'])
    await expect(page.locator('.certificate-note')).toHaveCount(2)
    await expect(page.locator('.interest-card').first().locator('li')).toHaveCount(3)
    await expect(page.locator('[data-section=plans] article')).toHaveCount(2)
    const text = await page.locator('#achievements').innerText()
    expect(text).not.toMatch(/\b(winner|finalist|first place)\b|победитель|жүлдегер/i)
    observations.push({ locale, learning: await page.locator('#learning').innerText(), activities: text, interests: await page.locator('#interests').innerText() })
  }
  await testInfo.attach('learning-activities-plans', { body: JSON.stringify(observations, null, 2), contentType: 'application/json' })
})

test('TC-05 projects retain purpose, stack, contribution and concise skill evidence', async ({ page }) => {
  await page.goto('/')
  for (const locale of locales) {
    await page.getByTestId(`lang-${locale}`).click()
    await expect(page.locator('.project-card h3')).toHaveText(['Hotel Booking API', 'Pythoria', 'OqyAI', 'StudyHub'])
    for (const card of await page.locator('.project-card').all()) {
      expect((await card.locator('.project-summary').innerText()).length).toBeGreaterThan(30)
      expect((await card.locator('.project-contribution').innerText()).length).toBeGreaterThan(40)
      await expect(card.locator('.detail-list li')).toHaveCount(3)
      expect(await card.locator('.tags li').count()).toBeGreaterThanOrEqual(5)
    }
    await expect(page.locator('.skill-group')).toHaveCount(6)
    for (const link of await page.locator('.skill-evidence').all()) {
      const target = await link.getAttribute('href')
      await link.click()
      await expect(page).toHaveURL(new RegExp(`${target}$`))
      await expect(page.locator(target! + ' h3')).toBeFocused()
    }
  }
})

for (const [number, locale, description] of [['07', 'en', /KBTU student/], ['08', 'ru', /Студент КБТУ/], ['09', 'kk', /ҚБТУ студенті/]] as const) {
  test(`TC-${number} language ${locale} switches from every essential section`, async ({ page }) => {
    await page.goto('/')
    for (const id of anchors) {
      await page.getByTestId(`lang-${locale === 'en' ? 'ru' : 'en'}`).click()
      await page.goto(`/#${id}`)
      const previous = await page.locator('main').innerText()
      await page.getByTestId(`lang-${locale}`).focus()
      await page.keyboard.press('Space')
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      await expect(page.locator('meta[name=description]')).toHaveAttribute('content', description)
      await expect(page).toHaveTitle(new RegExp(locale === 'en' ? 'Boranov Daniyar' : 'Боранов Данияр'))
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.getByTestId(`lang-${locale}`)).toBeFocused()
      await expect(page.locator(`#${id}-heading`)).toBeInViewport()
      expect(await page.locator('main').innerText()).not.toBe(previous)
      expect(await page.locator('main').innerText()).not.toMatch(/OWNER_INPUT_REQUIRED|REVIEW_REQUIRED|content\.unavailable/)
    }
  })
}

test('TC-12 axe full-page and expanded-menu scans across all locales and both themes', async ({ page }, testInfo) => {
  test.setTimeout(180_000)
  const summary = []
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const locale of locales) {
      await page.getByTestId(`lang-${locale}`).click()
      for (const theme of ['light', 'dark']) {
        if (await page.locator('html').getAttribute('data-theme') !== theme) await page.getByTestId('theme').click()
        // Inspect the final theme state after its short CSS transitions, not an intermediate frame.
        await page.evaluate(async () => {
          await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
          await Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => undefined)))
        })
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        await testInfo.attach(`axe-${width}-${locale}-${theme}`, { body: JSON.stringify(result), contentType: 'application/json' })
        summary.push({ width, locale, theme, passes: result.passes.length, incomplete: result.incomplete.map(item => item.id), violations: result.violations })
        expect.soft(result.violations, `${width}/${locale}/${theme}`).toEqual([])
      }
      if (width === 375) {
        await page.getByTestId('menu').click()
        const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        summary.push({ width, locale, theme: 'dark-menu-open', passes: result.passes.length, incomplete: result.incomplete.map(item => item.id), violations: result.violations })
        expect.soft(result.violations, `expanded menu ${locale}`).toEqual([])
        await page.keyboard.press('Escape')
      }
    }
  }
  await testInfo.attach('axe-summary', { body: JSON.stringify(summary, null, 2), contentType: 'application/json' })
})

test('TC-12 semantic headings, visible keyboard focus, touch targets and text resize/reflow', async ({ page, browserName }, testInfo) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  await page.keyboard.press(tabKey(browserName))
  await expect(page.locator('.skip-link')).toBeFocused()
  const outline = await page.locator('.skip-link').evaluate(item => ({ style: getComputedStyle(item).outlineStyle, width: parseFloat(getComputedStyle(item).outlineWidth) }))
  expect(outline.style).toBe('solid')
  expect(outline.width).toBeGreaterThanOrEqual(2)
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  for (const locale of locales) {
    await page.getByTestId(`lang-${locale}`).click()
    const structure = await page.evaluate(() => ({
      main: document.querySelectorAll('main').length, h1: document.querySelectorAll('h1').length,
      headings: [...document.querySelectorAll('h1,h2,h3,h4')].map(item => Number(item.tagName.slice(1))),
      empty: [...document.querySelectorAll('h1,h2,h3,h4')].filter(item => !item.textContent?.trim()).length,
      controls: [...document.querySelectorAll('header button')].map(item => item.getBoundingClientRect()).filter(box => box.width && box.height).map(box => ({width:box.width,height:box.height})),
    }))
    expect(structure.main).toBe(1); expect(structure.h1).toBe(1); expect(structure.empty).toBe(0)
    for (let index = 1; index < structure.headings.length; index++) expect(structure.headings[index]).toBeLessThanOrEqual(structure.headings[index - 1] + 1)
    for (const box of structure.controls) { expect(box.width).toBeGreaterThanOrEqual(44); expect(box.height).toBeGreaterThanOrEqual(44) }
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `200% text ${locale}`).toBe(1280)
    await testInfo.attach(`text-200-${locale}`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
    await page.evaluate(() => { document.documentElement.style.fontSize = '' })
    await page.setViewportSize({ width: 320, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await expect(page.locator('footer [data-section=privacy]')).toBeVisible()
    const homeTarget = await page.locator('.wordmark').boundingBox()
    expect.soft(homeTarget!.width, `Home touch width at 320px / ${locale}`).toBeGreaterThanOrEqual(44)
    expect.soft(homeTarget!.height).toBeGreaterThanOrEqual(44)
    await testInfo.attach(`reflow-equivalent-400-${locale}`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
    await page.setViewportSize({ width: 1280, height: 900 })
  }
})

test('TC-13 theme contrast, keyboard action, system changes and persistence', async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const observations = []
  for (const theme of ['light', 'dark']) {
    const control = page.getByTestId('theme')
    await control.focus(); await page.keyboard.press('Space')
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
    await expect(control.locator('svg')).toHaveAttribute('data-icon', theme === 'dark' ? 'sun' : 'moon')
    await expect(control).toHaveAttribute('title', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
    const colors = await page.evaluate(() => {
      const style=getComputedStyle(document.documentElement)
      return Object.fromEntries(['page','surface','elevated','text','text-secondary','text-muted','accent','accent-hover','accent-active','on-accent','control-border','focus'].map(key=>[key,style.getPropertyValue('--'+key).trim()]))
    })
    const luminance=(hex:string)=>(hex.length===4?'#'+[...hex.slice(1)].map(value=>value+value).join(''):hex).match(/[a-f\d]{2}/gi)!.map(value=>parseInt(value,16)/255).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4).reduce((sum,value,index)=>sum+value*[.2126,.7152,.0722][index],0)
    const contrast=(first:string,second:string)=>{const values=[luminance(first),luminance(second)].sort((a,b)=>a-b);return (values[1]+.05)/(values[0]+.05)}
    const neutral=['page','surface','elevated'].map(key=>colors[key])
    const textMinimum=Math.min(...['text','text-secondary','text-muted','accent','accent-hover'].flatMap(key=>neutral.map(bg=>contrast(colors[key],bg))))
    const buttonMinimum=Math.min(...['accent','accent-hover','accent-active'].map(key=>contrast(colors['on-accent'],colors[key])))
    const focusMinimum=Math.min(...neutral.map(bg=>contrast(colors.focus,bg)))
    expect(textMinimum).toBeGreaterThanOrEqual(4.5); expect(buttonMinimum).toBeGreaterThanOrEqual(4.5);expect(focusMinimum).toBeGreaterThanOrEqual(3)
    observations.push({theme,colors,textMinimum,buttonMinimum,focusMinimum})
    await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
  }
  await testInfo.attach('contrast-and-theme', { body: JSON.stringify(observations,null,2),contentType:'application/json' })
})

test('TC-14 reduced motion leaves navigation and preferences usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang','en')
  await page.locator('.hero-actions a[href="#projects"]').click()
  await expect(page.locator('#projects-heading')).toBeFocused()
  await page.getByTestId('lang-kk').click()
  await page.getByTestId('theme').click()
  const motion=await page.evaluate(()=>({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,durations:[...document.querySelectorAll('a,button')].map(item=>getComputedStyle(item).transitionDuration),scroll:getComputedStyle(document.documentElement).scrollBehavior}))
  expect(motion.reduced).toBe(true);expect(motion.durations.every(value=>value.split(',').every(part=>parseFloat(part)===0))).toBe(true)
  expect(motion.scroll).not.toBe('smooth')
})

test('TC-15 isolated unsupported preferences, denied storage and optional favicon failure', async ({ browser }) => {
  for (const failure of ['invalid', 'blocked', 'favicon']) {
    const context=await browser.newContext({colorScheme:'light'})
    if(failure==='invalid')await context.addInitScript(()=>{localStorage.setItem('portfolio.locale','xx');localStorage.setItem('portfolio.theme','neon')})
    if(failure==='blocked')await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get:()=>{throw new DOMException('Blocked','SecurityError')}})})
    if(failure==='favicon')await context.route('**/favicon.svg',route=>route.abort())
    const page=await context.newPage();await page.goto(origin)
    await expect(page.locator('html')).toHaveAttribute('lang','en')
    for(const locale of locales){await page.getByTestId(`lang-${locale}`).click();await expect(page.locator('html')).toHaveAttribute('lang',locale)}
    await page.getByTestId('theme').click();await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
    await expect(page.locator('[data-section=projects]')).toContainText('Hotel Booking API')
    if(failure==='blocked')await expect(page.getByRole('status')).toContainText('Баптау осы кіру кезінде')
    await context.close()
  }
})

test('TC-23 local privacy, two allowed preferences and no third-party app request', async ({ page },testInfo) => {
  const requests:string[]=[];const errors:string[]=[]
  page.on('request',request=>requests.push(request.url()));page.on('pageerror',error=>errors.push(error.message))
  await page.goto('/')
  for(const locale of locales){await page.getByTestId(`lang-${locale}`).click();await expect(page.locator('[data-section=privacy]')).toContainText(/analytics|аналитик/);await expect(page.locator('[data-section=privacy]')).toContainText(/External|внешних|Сыртқы/)}
  await page.getByTestId('theme').click()
  expect(await page.evaluate(()=>Object.keys(localStorage).sort())).toEqual(['portfolio.locale','portfolio.theme'])
  await expect(page.locator('form,input[type=password]')).toHaveCount(0)
  expect(requests.every(url=>url.startsWith(origin+'/'))).toBe(true);expect(errors).toEqual([])
  await testInfo.attach('network-and-storage', {body:JSON.stringify({requests,errors,storageKeys:await page.evaluate(()=>Object.keys(localStorage))},null,2),contentType:'application/json'})
})

test('release contracts reject review data, unsafe links and incomplete public approval', async () => {
  expect(validateContent(portfolio,catalogs,false)).toEqual([])
  expect(validateContent(portfolio,catalogs,true)).toEqual([])
  expect(validateContent({...portfolio,approvedLocales:[]},catalogs,true)).toContain('All three public translations need owner review.')
  const unsafe=['http://github.com/bdaniyar','javascript:alert(1)','data:text/html,test','file:///tmp/example','https://user:pass@example.com']
  for(const href of unsafe)expect(safeDestination({id:'unsafe',approval:'approved',kind:'repository',labelKey:'project.repo',href})).toBe(false)
  expect(safeDestination({id:'pending',approval:'pending',kind:'github',labelKey:'GitHub',href:'https://github.com/bdaniyar'})).toBe(false)
  expect(safeDestination({id:'email',approval:'approved',kind:'email',labelKey:'contact.email',href:'mailto:daniarboranov3@gmail.com?bcc=other@example.com'})).toBe(false)
  const preview={...portfolio,preview:{noticeKey:'review.notice',activitiesKey:'review.activities.pending',hobbiesKey:'review.hobbies.pending',contactKey:'review.contact.pending'}}
  expect(validateContent(preview,catalogs,true)).toContain('Review fixtures cannot enter a release.')
})
