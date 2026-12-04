import { fileURLToPath } from 'node:url'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import * as publicData from './src/content/public-data.ts'
import * as reviewData from './src/content/review-data.ts'
import { validateContent } from './src/content/validation.ts'

function staticAssetPaths(directory: string, prefix = ''): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const publicPath = `${prefix}/${entry.name}`
    return entry.isDirectory() ? staticAssetPaths(join(directory, entry.name), publicPath) : [publicPath]
  })
}

export default defineConfig(({ command, mode }) => {
  const isReview = mode === 'review' || (command === 'serve' && mode !== 'content')
  const isRelease = command === 'build' && !isReview
  const { portfolio, catalogs } = isReview ? reviewData : publicData
  const issues = validateContent(portfolio, catalogs, isRelease)
  const name = isReview ? 'review-data' : 'public-data'

  for (const media of portfolio.media) {
    if (!existsSync(fileURLToPath(new URL(`./public${media.src}`, import.meta.url)))) {
      issues.push(`Local media file is missing: ${media.id}.`)
    }
  }

  if (isRelease) {
    const publicDir = fileURLToPath(new URL('./public', import.meta.url))
    const approvedFiles = new Set(['/favicon.svg', '/THIRD_PARTY_NOTICES.txt', ...portfolio.media.map((asset) => asset.src)])
    for (const path of staticAssetPaths(publicDir)) {
      if (!approvedFiles.has(path)) issues.push(`Unregistered public asset: ${path}.`)
    }
  }

  if (issues.length) {
    throw new Error(`${isRelease ? 'Release content gate' : 'Local content check'} failed:\n- ${issues.join('\n- ')}`)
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
          return !isRelease ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }] : []
        },
      },
    ],
  }
})
