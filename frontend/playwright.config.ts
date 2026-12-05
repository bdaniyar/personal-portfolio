import { defineConfig } from '@playwright/test'

const target = process.env.PORTFOLIO_TEST_TARGET ?? 'review'
if (!['review', 'production'].includes(target)) throw new Error('PORTFOLIO_TEST_TARGET must be review or production.')

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 60_000,
  projects: [
    { name: 'chrome', use: { browserName: 'chromium', channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: target === 'production'
      ? 'npm --prefix .. run build && python3 -m http.server 4173 --bind 127.0.0.1 --directory ../src'
      : 'npm run build:review && python3 -m http.server 4173 --bind 127.0.0.1 --directory dist-review',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: false,
  },
})
