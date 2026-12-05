# Phase 03.1 owner-feedback refinement

December 4, 2026. Baseline: 14360be9b70116a88e41de9081298d764362722d. Same Phase 03 branch and PR #4. This is UI/content refinement and focused regression before Phase 04, not comprehensive acceptance or deployment.

The owner reports manually inspecting the local site and gives detailed design feedback. The text attachment mentions eight screenshots, but only the text file was available in this turn. No original owner screenshot is claimed as inspected or published. Twelve actual before pages were captured from the running reviewed version, without browser/account chrome. Owner feedback does not replace independent peer testing.

## Changes and before/after comparison

| Owner request | Before | Implemented result |
| --- | --- | --- |
| Neutral identity | Green-tinted surfaces and large editorial columns | Neutral light/dark tokens, restrained blue, system typography and one 1120px content width |
| Hero | Abstract circuit panel and long introduction | Typography-led single column, short student/backend introduction, location, two actions and three core technologies; no portrait or fictional display |
| Projects | Unequal featured columns, decorative art, purpose/contribution blocks | Equal 2×2 grid; first Hotel card subtly featured; meaningful icon, concise status/summary/contribution, three feature highlights, key tags and bottom-aligned links |
| OqyAI | Render demo link | Owner’s public personal repository, with localized GitHub Repository label; original team source stays private |
| Skills | Seven uneven categories and repeated evidence links | Six consistent cards: languages, backend, databases, infrastructure, testing/tools, AI. Python is first; two short evidence links remain |
| Education and learning | Long list of eleven areas with repeated status | KBTU and school retained; six selected entries, four previous and two current, with shared status headings and two-column content |
| Activities | Same hackathons repeated under certificates and participation | Exactly two event cards, each joining an activity to a separate validated certificate record; no competition placement or scan |
| Interests and plans | Unbalanced nested editorial columns | Four organized cards in a 2×2 layout, stacking logically on mobile; actual plans marker wraps career and learning goals |
| Contact | Only GitHub | Four authorized native actions with symbols, names and destinations: GitHub, LinkedIn, Telegram and email. No form or account system |
| Privacy | Oversized standalone section and heading | Compact readable footer block, unchanged anchor and required marker, with storage, host and external-service facts |
| Theme | Ambiguous current-state icon/name | Sun means switch to light; Moon means switch to dark, with localized name and title. System preference and saved choice retained |
| Sticky navigation | Owner reported a partially hidden heading | Not reproduced in the 12 direct-fragment baseline observations. Increased measured-header clearance to 24px and added assertions across all 36 new responsive states |
| Localization and compliance | Long prose and obligatory markers | All changes in EN/RU/KK; original anchors, eight regions, three language buttons, menu marker, requirement IDs, validation and static hosting preserved |

At 1440px and 100% zoom, full-page height changed from 7829 to 5281 CSS px in EN, 8102 to 5374 in RU, and 8080 to 5401 in KK. This is about one-third less scrolling, measured from the actual captures. It is not a loading-performance claim.

[Current design system](../design/DESIGN_SYSTEM.md) and [ADR-006](../design/decisions/ADR-006-owner-ui-refinement.md) describe exact tokens and layout choices. [Rendered content review](../content/OWNER_REVIEW_DRAFT.md) and [coursework inventory](../content/COURSEWORK_INVENTORY.md) distinguish the selected public content from the wider background.

## Actual verification

macOS 27.2.1, Node 22.22.0, npm 10.9.4, Playwright 1.65.1, Chrome 158.0.8127.89. Narrow widths use desktop Chrome emulation; they are not real-device tests. No dependency or lockfile changed, so the existing verified locked install was reused.

| Check | Command/method | Actual result |
| --- | --- | --- |
| TypeScript and review build | npm run typecheck; npm run build:review; both also run by the test server startup | PASS after removing one unused test variable. 59 modules; local review HTML/CSS/JS generated |
| Retained smoke | Existing portfolio.smoke.spec.ts | 7 passed, including navigation, keyboard, all locales, metadata, persistence, system theme, blocked storage and supported widths |
| Teacher compatibility | Existing teacher.spec.ts | 3 passed; exact markers, meaningful regions, 375px, UTF-8, local assets, static server and mobile menu retained |
| Focused refinement | New refinement.spec.ts | 7 passed: six viewport cases covering all locales/themes, plus contact/project destination and keyboard checks |
| Full run | From frontend/: PLAYWRIGHT_CHANNEL=chrome npx playwright test --reporter=line | 17 passed (14.1s), exit 0. [Actual scenario summary](../evidence/phase03-1/browser-results.txt) |
| Rendered screenshots | Actual app at 1440, 1024, 768, 390, 375 and 320px; EN/RU/KK; light/dark | 36 viewport captures and 12 full after pages. Every captured HTML language and scroll width matched the requested state, with no page error |
| Visual review | Full desktop/mobile pages and six contact sheets of actual states | Neutral palette, aligned cards, legible Cyrillic/Kazakh, no illustration, clipped heading, excess empty heading column or horizontal overflow observed. Footer privacy remains readable without splitting the Russian word |
| Token contrast | WCAG luminance calculation across actual CSS neutral tokens | All tested normal text/link/button pairs ≥4.5:1 and controls/focus ≥3:1. [Values](../evidence/phase03-1/contrast.json). Full accessibility review remains Phase 04 |
| Release safeguard | npm run build | Expected exit 1 solely for missing final language review. No stale root index. Existing runtime notices are now explicitly registered in the public-asset allowlist; unknown assets are still rejected |
| Official sources | npm run check:submission | PASS: exact schemas, 59 original baseline IDs, parents, iterations, matching locale keys, identifiers and current documentation links |
| Git and privacy | git diff --check; source/evidence review | PASS. Raw prompt/session records remain private; authorized contacts are public; no submission identifier in the site or private project destination added |

The final asset review also replaced the remaining green favicon with a neutral BD monogram. Page screenshots exclude browser chrome and retain the same rendered layout; the final full regression was rerun after that asset change.

The final test run used updated assertions for the requested theme action labels and Sun/Moon icons, preserving the persistence, keyboard and system behavior checks. No original scenario was removed. Additional assertions cover project row alignment, 3/2/1 skill columns, six selected subjects, two unique events, four interests, four contacts, footer privacy, OqyAI’s exact source link and an unlinked StudyHub.

## Failures and limits

- An initial git diff check reported CRLF as trailing whitespace in the changed CSV row. The file was normalized to LF; its exact schema and contents are retained.
- One initial type check reported an unused local variable in the new contact test. It was removed; the complete build/typecheck and 17 tests passed afterward.
- GitHub Chrome navigation timed out, although independent anonymous HTTPS returned 200 for the profile and OqyAI repository, and GitHub reports the repository public. LinkedIn returned 999, so its public content was not verified. Telegram opened with 200. Exact outcomes are in the [link inventory](../content/EXTERNAL_LINK_INVENTORY.md). No email or chat message was sent.
- Production remains blocked by final locale review. The official acceptance CSV retains only the complete local persistence result, retested here. The other 22 full acceptance tests, human translation review, peer testing, wider browsers, security and hosted checks remain pending.

## Screenshot paths

[Before capture record](../evidence/phase03-1/before/captures.json) and [after capture record](../evidence/phase03-1/after/captures.json). Twelve before full pages and 48 after screenshots are real captures. All after viewport screenshots use the name WIDTH-LOCALE-THEME-top.png; full pages at 1440/375 omit -top.

| Locale | Before desktop | After desktop | Before mobile | After mobile |
| --- | --- | --- | --- | --- |
| EN | [1440 light](../evidence/phase03-1/before/1440-en-light.png) | [1440 light](../evidence/phase03-1/after/1440-en-light.png) | [375 light](../evidence/phase03-1/before/375-en-light.png) | [375 light](../evidence/phase03-1/after/375-en-light.png) |
| RU | [1440 dark](../evidence/phase03-1/before/1440-ru-dark.png) | [1440 dark](../evidence/phase03-1/after/1440-ru-dark.png) | [375 light](../evidence/phase03-1/before/375-ru-light.png) | [375 light](../evidence/phase03-1/after/375-ru-light.png) |
| KK | [1440 light](../evidence/phase03-1/before/1440-kk-light.png) | [1440 light](../evidence/phase03-1/after/1440-kk-light.png) | [375 dark](../evidence/phase03-1/before/375-kk-dark.png) | [375 dark](../evidence/phase03-1/after/375-kk-dark.png) |

The [source checksums](../evidence/phase03-1/SOURCE_SHA256SUMS.txt) identify the tested app. [Evidence checksums](../evidence/phase03-1/SHA256SUMS.txt) cover the public evidence.

## Changed implementation files

- frontend/src/app/App.tsx — compose Contact in main and compact privacy in the footer.
- frontend/src/components/SiteHeader.tsx, PortfolioUi.tsx, Visuals.tsx — language/navigation preserved, next-theme action and original meaningful symbols, descriptive source-link names.
- frontend/src/sections/ProfessionalSections.tsx, BackgroundSections.tsx — new layouts and concise typed content rendering.
- frontend/src/styles/site.css — complete neutral token and responsive grid system.
- frontend/src/content/model.ts, public-data.ts, validation.ts — six categories/subjects, authorized contacts, OqyAI source, event/certificate references and checks.
- frontend/src/i18n/locales/en.json, ru.json, kk.json — matching concise copy and action labels.
- frontend/vite.config.ts — explicit runtime-notice asset registration.
- frontend/public/favicon.svg — neutral blue BD monogram, replacing the last green circuit mark.
- frontend/tests/portfolio.smoke.spec.ts, teacher.spec.ts, refinement.spec.ts — retained scenarios and focused assertions.

Current documentation, inventories, privacy classification, licenses, ADR, official working sources, AI exchange and evidence are updated alongside these files. Historical artifacts, commits and tags remain.

## Review boundary

The requested UI refinement is ready for Phase 04 when the owner chooses to proceed. Phase 04 has not begun. Final translation approval, genuine remaining AI activities, independent peer testing, teacher feedback and later deployment/submission remain open. PR #4 is updated for review and is not merged. No deployment, final binary submission files or v1.0 tag were created.

Preview: http://127.0.0.1:4173/. Restart with npm run build:review then npm run preview:review, or use npm run dev.
