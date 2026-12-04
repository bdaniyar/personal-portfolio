import lighthouse from '../frontend/node_modules/lighthouse/core/index.js'
import { launch } from '../frontend/node_modules/chrome-launcher/dist/index.js'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir, cpus, totalmem } from 'node:os'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { execFileSync } from 'node:child_process'

const url = 'http://127.0.0.1:4173/'
const { values } = parseArgs({ options: { output: { type: 'string', default: 'docs/evidence/phase04/performance/' } } })
const output = new URL(`../${values.output.replace(/\/?$/, '/')}`, import.meta.url)
mkdirSync(output, { recursive: true })
const runs = []
for (let number = 1; number <= 3; number++) {
  const profile = mkdtempSync(join(tmpdir(), 'tsis-lighthouse-'))
  const chrome = await launch({
    chromePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    chromeFlags: ['--headless=new', '--no-first-run', '--no-default-browser-check'],
    userDataDir: profile,
  })
  try {
    const result = await lighthouse(url, {
      port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance'],
      formFactor: 'mobile', throttlingMethod: 'simulate', disableStorageReset: false,
      screenEmulation: { mobile: true, width: 375, height: 812, deviceScaleFactor: 1, disabled: false },
    })
    if (!result) throw new Error('Lighthouse returned no result')
    const report = result.lhr
    writeFileSync(new URL(`run-${number}.json`, output), JSON.stringify(report, null, 2) + '\n')
    const run = {
      number, fetchTime: report.fetchTime, lighthouseVersion: report.lighthouseVersion,
      score: (report.categories.performance.score ?? 0) * 100,
      lcpMs: report.audits['largest-contentful-paint'].numericValue,
      fcpMs: report.audits['first-contentful-paint'].numericValue,
      tbtMs: report.audits['total-blocking-time'].numericValue,
      cls: report.audits['cumulative-layout-shift'].numericValue,
      runtimeError: report.runtimeError ?? null,
      config: report.configSettings, environment: report.environment,
    }
    runs.push(run)
    console.log(JSON.stringify({ number, score: run.score, lcpMs: run.lcpMs, runtimeError: run.runtimeError }))
  } finally {
    await chrome.kill()
    rmSync(profile, { recursive: true, force: true })
  }
}
const median = values => [...values].sort((a,b)=>a-b)[1]
const summary = {
  candidate: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  url, method: 'Three fresh isolated Chrome profiles; storage reset enabled; simulated mobile Slow 4G and CPU throttling; no concurrent browser test run.',
  hardware: { arch: process.arch, cpu: cpus()[0].model, logicalCpus: cpus().length, memoryBytes: totalmem() },
  runs, medianScore: median(runs.map(run=>run.score)), medianLcpMs: median(runs.map(run=>run.lcpMs)),
}
summary.pass = runs.every(run=>!run.runtimeError) && summary.medianScore >= 85 && summary.medianLcpMs <= 2500
writeFileSync(new URL('summary.json', output), JSON.stringify(summary,null,2)+'\n')
console.log(JSON.stringify({ medianScore: summary.medianScore, medianLcpMs: summary.medianLcpMs, pass: summary.pass }))
if (!summary.pass) process.exitCode = 1
