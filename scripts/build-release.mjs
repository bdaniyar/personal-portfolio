import { spawnSync } from 'node:child_process'
import { existsSync, renameSync, rmSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const staging = root + 'frontend/dist'
const output = root + 'src'
const failureMarker = root + 'src/RELEASE_PENDING.txt'

// Invalidate a previous release before running any check so it cannot be uploaded as current.
rmSync(output, { recursive: true, force: true })
mkdirSync(output)
writeFileSync(output + '/.gitkeep', '')
writeFileSync(failureMarker, 'Production output pending. Run npm run build after content approval.\n')
rmSync(staging, { recursive: true, force: true })
const result = spawnSync('npm', ['run', 'build'], { cwd: root + 'frontend', stdio: 'inherit' })
if (result.status !== 0 || !existsSync(staging + '/index.html')) process.exit(result.status || 1)
rmSync(output, { recursive: true, force: true })
renameSync(staging, output)
console.log('Validated static release written to root src/.')
