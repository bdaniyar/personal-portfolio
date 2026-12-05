# Phase 02 verification results

Environment: November 28, 2026 in Almaty. Node.js 22.22.0, npm 10.9.4 and Google Chrome 158.0.8127.88 on macOS. The browser used desktop Chrome with varied CSS viewport sizes. Results apply to the neutral static review build.

| Command or check | Actual result |
| --- | --- |
| `npm install` and `npm ci` | Installation and lockfile-based reinstall succeeded. `npm ls --depth=0` confirmed the selected dependencies. |
| `npm run typecheck` | Passed. No standalone lint configuration is present. |
| `npm run build:review` | Passed. Vite emitted `dist-review/index.html`, bundled CSS and JS, and the local favicon. |
| `npm run preview:review -- --port 4173 --strictPort` and `curl -fsS http://127.0.0.1:4173/` | The loopback static server returned HTTP 200. The entry had UTF-8, English initial HTML, hashed root asset paths and review no-index metadata. |
| `env -u NO_COLOR PLAYWRIGHT_CHANNEL=chrome npm run test:smoke -- --repeat-each=3` | Seven scenarios passed three times, 21 executions in total. Source is in [portfolio.smoke.spec.ts](../../frontend/tests/portfolio.smoke.spec.ts). |
| `npm run dev -- --mode content --port 5174 --strictPort` | Chrome opened the loopback public-source editing mode. Fixture content and the fixture notice were absent. |
| `npm run build` | Expected rejection with exit 1 from the release gate. Owner content and three-language review are missing. No `dist/index.html` was produced. |
| `node --input-type=module` checks | The release validator rejected fixture copy, pending approvals, missing or blank locale keys and an HTTP destination. A Chrome check read 36 live CSS text, link, focus and control color pairings across both themes. Each met its design threshold. |
| `git diff --check`, prompt `cmp`, `shasum -a 256`, `git check-ignore` | Clean diff. The raw prompt matches its attachment and remains ignored, along with the screenshots and review files. |

## Browser coverage

- Verified a direct Education fragment and links to all ten anchors. Checked heading focus, current-section markers, footer, browser console errors and unexpected external requests.
- Exercised the skip link and mobile disclosure with Tab, Enter, Space and Escape. Verified dismissal and target focus on a 320 px viewport.
- Switched through RU, KK and EN. Checked text, title, description and document language. The section and selector focus stayed in place. Russian persisted on reload and revisit.
- Verified system theme selection, explicit keyboard toggling, persistence, and CSS motion disabled by the reduced-motion preference.
- Isolated invalid and unavailable LocalStorage. Theme and locale stayed usable. Blocked writes produced a localized status.
- Checked viewport and control bounds, target heights and native select text width at 320, 390, 768, 1024, 1440 and 1600 CSS px in every language. Visual review caught clipped locale labels. Widened the selector and verified the corrected screens.

All 23 [product acceptance tests](../testing/TEST_PLAN.md) remain `NOT_RUN`. The smoke results cover parts of TC-01, TC-02, TC-07 through TC-15, TC-20, TC-22 and TC-23. Owner content approval, actual external destinations, peer testing, broader device and browser coverage, full accessibility and security review, performance measurements and hosted verification remain pending.

## Captures

All screenshots are actual Chrome output. The integrated browser preview host was unavailable. The loopback server, Playwright runs and captures provided the browser evidence.

| Evidence | Ignored local location |
| --- | --- |
| Four initial captures at 1440 and 390 CSS px in both themes | `.private/ai-evidence/phase-02/initial/` |
| Desktop 1440 CSS px | `current/desktop-en-dark.png`, `desktop-en-light.png`, `desktop-ru-dark.png` |
| Mobile 390 CSS px | `current/mobile-en-dark.png`, `mobile-en-light.png`, `mobile-ru-light.png`, `mobile-kk-dark.png` |
| Small mobile 320 CSS px | `current/small-mobile-kk-light.png`, `small-mobile-ru-dark.png`, `small-mobile-kk-menu-light.png` |
| Before-fix navigation traces and current results | `current/contact-location-before-fix.zip`, `current/skip-focus-before-fix.zip`, `current/smoke.log`, `current/production-gate.log` |

Paths starting with `current/` are relative to `.private/ai-evidence/phase-02/`. Each screenshot folder includes SHA-256 receipts. See the [initial generation review](../implementation/INITIAL_GENERATION_REVIEW.md).
