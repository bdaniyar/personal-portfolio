import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import * as publicData from './src/content/public-data'
import * as reviewData from './src/content/review-data'
import { validateContent } from './src/content/validation'

export default defineConfig(({ command, mode }) => {
  const isReview = command === 'serve' || mode === 'review'
  const { portfolio, catalogs } = isReview ? reviewData : publicData
  const issues = validateContent(portfolio, catalogs, !isReview)
  const name = isReview ? 'review-data' : 'public-data'

  for (const media of portfolio.media) {
    if (!existsSync(fileURLToPath(new URL(`./public${media.src}`, import.meta.url)))) {
      issues.push(`Local media file is missing: ${media.id}.`)
    }
  }

  if (issues.length) {
    throw new Error(`${isReview ? 'Review content check' : 'Release content gate'} failed:\n- ${issues.join('\n- ')}`)
  }

  return {
    base: '/',
    resolve: {
      alias: { '@portfolio-data': fileURLToPath(new URL(`./src/content/${name}.ts`, import.meta.url)) },
    },
    build: { outDir: mode === 'review' ? 'dist-review' : 'dist' },
    plugins: [
      tailwindcss(),
      {
        name: 'portfolio-document-metadata',
        transformIndexHtml() {
          return isReview ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }] : []
        },
      },
    ],
  }
})
