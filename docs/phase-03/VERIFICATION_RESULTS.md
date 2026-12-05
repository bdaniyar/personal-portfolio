# Phase 03 verification — December 4, 2026

These are actual local checks of the owner-authorized multilingual content preview. They are not hosted verification, full accessibility certification, peer testing or approval of translations.

The tested application is identified by the [source checksums](../evidence/phase03/SOURCE_SHA256SUMS.txt). Only documentation and evidence were changed after this source snapshot. Review output stays separate from the blocked production output.

## Environment and commands

macOS 27.2.1; Node 22.22.0; npm 10.9.4; Playwright 1.65.1; installed Google Chrome 158.0.8127.89. Vite 8.4.0. Desktop Chrome emulation does not count as a real mobile device test.

| Check | Actual command or method | Observed result |
| --- | --- | --- |
| Dependency lock | npm --prefix frontend ci | Installed the locked dependency set. No app dependency was added for this phase. |
| TypeScript | npm run typecheck | PASS, exit 0. App and test sources compile. |
| Review build | npm run build:review | PASS, exit 0; 59 modules. Local HTML, CSS, JavaScript, favicon and runtime notices. |
| Retained smoke suite | From frontend/: PLAYWRIGHT_CHANNEL=chrome npx playwright test | All 7 existing scenarios passed after adapting the selector and real copy. |
| New teacher suite | Same full Playwright invocation | All 3 new scenarios passed: markers and language behavior at 375/1440px, plus the actual 375px menu. |
| Full final local run | env -u NO_COLOR PLAYWRIGHT_CHANNEL=chrome npx playwright test --reporter=line | 10 passed (10.4s), exit 0. [Observed run summary](../evidence/phase03/browser-results.txt). |
| Release gate and stale output | Place an owned test index in root src/, then npm run build | Expected exit 1: all three public translations need owner review. The stale index was removed. Root src/ contains .gitkeep and an ignored pending marker, with no deployable index or assets. |
| Official sources | npm run check:submission | PASS for schemas, baseline IDs, parents, iterations, locale keys, public identifiers, evidence and current local documentation links. This is a working-source check, not final submission acceptance. |
| OqyAI destination | HTTPS request and actual Chrome page navigation | HTTP 200; browser title OqyAI and a visible reading-literacy landing page. Free hosting may need a cold start. |
| Repository preservation | Local Git and GitHub metadata | Existing public repository renamed in place. PR #3 merged only after its reviewed head matched 7e98fd653ace287a0eea30169ff8f078fb21177f. Regular merge 1adf66481939b599154a876ac6cff4bcad9e15af. Initial tag still points to dce9d3427d8a82069e1234a7e3356178fdd9f0ef. |

## Browser coverage

- Real KK/RU/EN buttons change content, document language, title and description. Selected state, clicked-button focus, current fragment and section position are checked. Russian persists after reload and revisit.
- Blocked storage and unsupported stored values keep controls usable. Visible failure text is localized. Theme and reduced-motion behavior remain covered.
- Eight unique data-section regions contain visible meaningful content in every locale. Exactly four projects appear in the requested order. The two populated activity groups display confirmed participation only.
- The actual mobile trigger opens navigation, follows an education link, dismisses with Escape and restores focus.
- No horizontal overflow was found at 320, 375, 390, 768, 1024, 1440 or 1600 CSS px. The language buttons retain 44px targets.
- Local assets loaded without a failed response or console/page error. Fragment navigation works on a file-only HTTP server, with no server route rewrite.
- UTF-8, viewport, meaningful title and HTTPS external destinations were checked. No HTML img element is used; the alt-attribute check therefore has zero image instances. Original SVG illustrations are decorative and excluded from the accessibility tree. A full manual alternatives and accessibility audit remains for Phase 04.

## Defects found and retested

| Finding | Correction | Actual retest |
| --- | --- | --- |
| Initial type check found stale pending-approval references and untyped image alternative access in the new test | Updated the removed approval references and used attribute access in the image probe | TypeScript and both builds passed their type-check stage |
| Contact contained only a short heading and link, below the new meaningful-content probe | Added a natural contact sentence in all three locales | Both marker scenarios passed |
| Duplicate content ID github used for a technology and a contact link | Renamed the contact record to contact-github | Review validator and build passed |
| Optional empty extracurricular category displayed an awaiting-information message in review | Omitted empty groups and added a browser assertion for populated categories | Final 10-scenario run passed; screenshots recaptured |
| Several practical-learning lines repeated the description | Rewrote practical outcomes from supplied coursework | Locale parity and rendered content checked; screenshots recaptured |

An early npm exec invocation was run from the repository root and did not load the moved Playwright config, so those attempts failed with an invalid URL before testing the app. The corrected command runs from frontend/. A first log redirection also failed because its private directory did not exist; no test ran in that attempt. These command errors are not counted as successful executions.

## Acceptance records and limits

TC-10 / T-13 (AC-13) is the single complete local acceptance behavior executed and entered into the official tests.csv. The other 22 baseline tests remain NOT_RUN because their full criteria include content review, broader environments, accessibility, peer or hosted checks. The 10 browser scenarios do not become 10 final acceptance records by renaming them.

## Screenshots and visual inspection

Twelve full-page screenshots and twelve matching viewport captures cover three languages, two themes, 1440×1000 desktop and 375×812 mobile. The [capture record](../evidence/phase03/captures.json) records browser, actual HTML language and scroll width. Each page width matched its viewport.

| Locale | Desktop light | Mobile light | Desktop dark | Mobile dark |
| --- | --- | --- | --- | --- |
| EN | [Full](../evidence/phase03/desktop-en-light.png) | [Full](../evidence/phase03/mobile-en-light.png) | [Top](../evidence/phase03/desktop-en-dark-top.png) | [Top](../evidence/phase03/mobile-en-dark-top.png) |
| RU | [Full](../evidence/phase03/desktop-ru-light.png) | [Full](../evidence/phase03/mobile-ru-light.png) | [Top](../evidence/phase03/desktop-ru-dark-top.png) | [Top](../evidence/phase03/mobile-ru-dark-top.png) |
| KK | [Full](../evidence/phase03/desktop-kk-light.png) | [Full](../evidence/phase03/mobile-kk-light.png) | [Top](../evidence/phase03/desktop-kk-dark-top.png) | [Top](../evidence/phase03/mobile-kk-dark-top.png) |

Assistant visual inspection covered the header, Cyrillic and Kazakh glyphs, project cards, long educational text, activities, plans and contact. No clipped content or overflowing controls were observed. This is not a human or native-speaker translation review.

## Remaining release actions

One consolidated owner review of the complete content, real teacher feedback, peer testing, Phase 04 quality/security/agentic review and genuine remaining AI exchanges, Phase 05 deployment and hosted verification, and Phase 06 final files/reflection are still needed. Confirm the teacher’s handling of private raw AI evidence, the unavailable public Codex project link and form-test applicability. No deployment or v1.0 tag was created.
