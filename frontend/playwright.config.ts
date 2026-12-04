import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run build:review && python3 -m http.server 4173 --bind 127.0.0.1 --directory dist-review',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: false,
  },
})
