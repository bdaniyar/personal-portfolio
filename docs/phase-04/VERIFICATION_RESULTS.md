# Phase 04.1 verification results

December 4, 2026 (Asia/Almaty). Local quality verification after the owner’s Phase 03.1 refinement. This report records testing and evidence, not release approval. Application defects are left for Phase 04.2.

## Candidate and environment

PR #4’s current reviewed head was verified as `f733de1e075cde10a7789eab44eb300ef164b1cf`. It remains unmerged: no owner merge authorization was supplied. Branch `test/phase-04-quality` starts at that head. QA infrastructure commit `a30128e3ac0323cc7284fa44fa595d6ff753f09a` adds coverage, axe and Lighthouse; QA follow-up `1ecf945` contains supplemental widths, argument forwarding and evidence validation; the final documentation commit contains the collected evidence. No application source or public asset was changed from the reviewed head. The initial-generation tag and entire history remain intact.

macOS 27.2.1, Apple M3, arm64, 8 logical CPUs, 16 GiB RAM; Node 22.22.0, npm 10.9.4, Playwright 1.65.1, installed Chrome 158.0.8127.89, bundled WebKit 27.2 (revision 2388). Firefox revision 1572 downloaded, but could not launch a profile. All mobile viewports are desktop browser emulation. No physical phone, actual Safari, Edge or hosted site was tested.

The application is served as static files at `http://127.0.0.1:4173/`. [Source checksums](../evidence/phase04/SOURCE_SHA256SUMS.txt) identify the tested code, dependencies, configuration and final test sources. [Clean-checkout evidence](../evidence/phase04/clean-checkout.json) identifies byte-identical review assets rebuilt at a30128e. Raw logs, JSON, traces and participant placeholders remain in ignored `.private/test-evidence/phase04/`; public JSON summaries remove local paths and retain original-file checksums. [Evidence checksums](../evidence/phase04/SHA256SUMS.txt) cover the public artifacts.

## Automated executions

| Actual run | Chrome | WebKit | Firefox | Total |
| --- | --- | --- | --- | --- |
| Initial full matrix, 161.5 s | 29 PASS / 3 FAIL | 22 PASS / 10 FAIL | 1 PASS / 31 launch failures | 52 PASS / 44 FAIL |
| Final available-engine run, 109.4 s | 31 PASS / 1 FAIL | 27 PASS / 5 FAIL | Not repeated | 58 PASS / 6 FAIL |
| Supplemental TC-01 at 320/390px, 20.5 s | 2 PASS | 2 PASS | Unavailable | 4 PASS |

These are three separate executions, not one 68-scenario run. The latest evidence totals 62 successful and 6 unsuccessful scenarios across the available engines. A scenario count is not an acceptance-test count. The one Firefox PASS is the pure content/link contract case, which does not launch a browser; it proves no Firefox compatibility.

Teacher compatibility: Chrome **3/3 PASS**, including exact eight section markers, language buttons, 375px menu and local assets. WebKit **1/3 PASS**: the 375px menu case passes; its 375px/1440px marker-and-language scenarios stop at the native mouse-focus assertion, so those full teacher scenarios remain FAIL rather than being relabeled successful. The separate keyboard-switch and layout probes pass.

Public per-scenario results: [initial](../evidence/phase04/playwright-initial-summary.json), [final](../evidence/phase04/playwright-final-summary.json), [supplement](../evidence/phase04/playwright-navigation-summary.json). The original 17 baseline scenarios were retained without source edits. Chrome passes all 17. WebKit passes 13/17, with four failures involving default Tab or mouse-click focus expectations. The 15 new scenarios in the final run pass 14/15 per engine; its semantic/target/resize case fails. Two further navigation cases were then added and passed in both engines.

Infrastructure corrections between runs: wait for actual theme CSS animations to finish before stable-state axe measurements; parse minified three-digit hex colors correctly; test retained keyboard focus using a focused button plus Space rather than assuming mouse clicks focus native buttons on every platform. Root npm test wrappers also forward project arguments correctly. Two public WebKit screenshots contained an EXIF chunk; it was removed losslessly, with original files kept private and pixel data unchanged. The public-metadata audit now rejects such chunks. No axe rule was disabled. A stable-state diagnostic independently found zero contrast violations. The new semantic case retains its soft failure for default Tab and continues gathering evidence. Original failures remain visible.

Reproduction from repository root:

```sh
npm --prefix frontend ci
cd frontend
npx playwright install firefox webkit
npm run test:quality -- --project=chrome --project=webkit --reporter=line
npx playwright test acceptance --project=chrome --project=webkit --grep 'TC-01.*(320|390)px'
```

The current suite has 34 scenarios per project; the historical final run had 32 before the supplemental widths were added. Default `npm run test:quality` attempts all three configured engines. A test-managed server requires port 4173 to be free.

## Complete acceptance cases

**13 PASS, 1 FAIL, 9 PENDING out of 23.** Fourteen complete local cases were executed, exceeding the twelve-case minimum for execution count; final submission acceptance remains incomplete. PENDING means the full case is incomplete even where a useful local subcheck passed. Untouched hosted/peer portions are NOT_RUN.

| Case | Result | Actual observation / remaining scope |
| --- | --- | --- |
| TC-01 | PASS | All ten anchors, direct fragments, sticky clearance and destination-heading focus in all locales at 1440, 375, 320 and 390px, Chrome/WebKit. |
| TC-02 | PASS | Exact home identity, Python backend direction, introduction and language control at 1024/1440px in all locales. |
| TC-03 | PASS | KBTU, exact major, school and owner-confirmed 2024–2028 dates match all three rendered catalogs. |
| TC-04 | PASS | Six selected topics, four previous/two current; two unique participation events/certificates, three hobbies and future goals match owner direction. No win/ranking claim. |
| TC-05 | PASS | Four projects in approved order, purpose in concise summaries, stack, contribution and three implemented-feature highlights each; six skill cards and functional evidence anchors. Sources and owner declarations cross-checked. |
| TC-06 | PENDING | Four GitHub destinations and Telegram reach expected pages with 200 in Chrome and anonymous HTTPS. LinkedIn returns 999; actual profile content remains unverified. Native mailto format is valid; no message was sent. |
| TC-07 | PASS | English content, labels, title, description and lang update from every essential section, preserving fragment and keyboard control focus. |
| TC-08 | PASS | Same Russian checks; readable Cyrillic inspected in actual rendered evidence. |
| TC-09 | PASS | Same Kazakh checks; Kazakh characters inspected in actual rendered evidence. |
| TC-10 | PASS | Russian survives reload/revisit with storage enabled; retained Chrome regression and new cross-engine preference checks. |
| TC-11 | PENDING | Emulated 320/375/390/768/1024/1440 layouts checked in both engines and all locales/themes. Physical-device portion NOT_RUN. Small Home target recorded under TC-12. |
| TC-12 | FAIL | Zero axe violations in 30 states, but root-text enlargement overflows the header and mobile Home target misses the project’s 44px target. WebKit default Tab skip path also fails in this environment. See defect register. |
| TC-13 | PASS | System preference, localized next-action Sun/Moon name/title, keyboard switching, saved theme and token contrast checked. |
| TC-14 | PASS | Reduced-motion media setting disables control transitions/smooth scrolling while navigation and preferences work. |
| TC-15 | PASS | Separate invalid preferences, denied LocalStorage and aborted optional favicon runs preserve content/control operation; visible recovery status is localized. No content image requires a fallback in this design. |
| TC-16 | PASS | Three cold mobile Lighthouse measurements: median performance 100 and median LCP 901.0598ms, against this identifiable static review candidate. |
| TC-17 | PENDING | Independent participant NOT_RUN; [six-task protocol](../testing/PEER_TEST_PROTOCOL.md) ready. Owner design feedback is not substituted. |
| TC-18 | PENDING | Chrome/WebKit executed; Firefox launch unavailable, actual Safari/Edge and physical iOS/Android NOT_RUN. Focus compatibility finding remains open. |
| TC-19 | PENDING | Local source/history/dependency/license/evidence checks passed. Final production output audit awaits real locale approval and production build. |
| TC-20 | PENDING | Clean checkout installs and reproduces byte-identical review output. Production command exits 1 for missing owner locale approval, correctly producing no root index. |
| TC-21 | PENDING | Hosted HTTPS NOT_RUN; deployment is outside this phase. |
| TC-22 | PENDING | 186 matching, nonempty keys per locale and actual AI editorial review completed; human/owner final translation review still pending. |
| TC-23 | PENDING | Local privacy statements, two preference keys, destinations and first-party-only app requests checked. Final deployed production retest NOT_RUN. |

## Criterion coverage and official records

All **19/19 criteria are mapped**. **16/19 have executed local criterion results: 15 PASS and 1 FAIL; 3 remain PENDING**. These are local candidate results, not approval to publish or a claim that all release preconditions hold. AC-06 checks the representative review candidate’s content, destinations and retained license notices; final production promotion is still blocked. AC-10–12 technical behavior passed; final human language approval remains TC-22.

| Criteria | Local result | Evidence |
| --- | --- | --- |
| AC-01, AC-02 | PASS | Exact facts, home and education at two desktop widths in both engines |
| AC-03, AC-04, AC-07 | PASS | TC-04’s one shared execution compares learning/activity/interests/plans in all locales |
| AC-05, AC-06 | PASS | Project/skill assertions, current public links, source/privacy/license audit |
| AC-08 | PENDING | Requires hosted contact/privacy verification; LinkedIn also restricted |
| AC-09 | PASS | All essential anchors/locales at 320/390px; no default-size horizontal overflow |
| AC-10, AC-11, AC-12, AC-13 | PASS | Switching at every section, metadata, readable glyphs and persistence |
| AC-14 | FAIL | Chrome keyboard path passes; WebKit default Tab skips links. Native-control reproduction limits attribution to app code |
| AC-15, AC-16, AC-17 | PASS | Reduced motion, both-theme contrast/persistence and isolated failure recovery |
| AC-18 | PENDING | Performance passes; required independent peer portion NOT_RUN |
| AC-19 | PENDING | Production build/deployment, missing browser environments and hosted checks remain |

[tests.csv](../tests.csv) contains 20 executed rows: 16 criterion results and four extra local audit/measurement records with empty ac_id, as allowed by the official guide. Repeated criterion rows from TC-04 are distinct mappings, not distinct test executions. T-08, T-18 and T-19 stay reserved and absent until executable; no pending result is encoded as PASS or FAIL. The original 59 requirements/story/criterion records are byte-unchanged. [Mapping](../testing/OFFICIAL_TEST_MAPPING.md) and [traceability](../requirements/TRACEABILITY_MATRIX.md) retain every ID.

## Accessibility and responsive observations

axe-core 4.14.1 scans WCAG 2 A/AA, 2.1 AA, 2.2 AA and best-practice tags. Per engine: 12 full-page states (1440/375 × three locales × two themes) and three open-menu states. [Chrome](../evidence/phase04/axe-chrome.json) and [WebKit](../evidence/phase04/axe-webkit.json): **0 violations in 30 scans**. The six expanded-menu scans have incomplete color-contrast checks for hero text behind the menu; these are not claimed as automatic passes. [Manual follow-up](../evidence/phase04/axe-menu-manual-followup.json) identifies occluded nodes, while visible menu labels were inspected and stable token contrast independently checked. No complete WCAG certification is claimed.

Browser-assisted inspection found one main/h1, nonempty logical h1–h4 hierarchy, named controls, descriptive repository links and decorative SVGs excluded from naming. Chrome’s initial Tab exposes the skip link, Enter reaches main, menu Escape returns focus, and section navigation focuses its heading. A visible solid focus outline is at least 2px. Native keyboard controls and programmatically focused skip/navigation work in WebKit, but its initial Tab and mouse-click focus differ under this host policy. [Native HTML control reproduction](../evidence/phase04/webkit-native-focus.json) shows the same behavior without application code; it remains an unresolved compatibility observation, not a fabricated app-only defect or a full keyboard PASS.

At default text size all six requested widths fit; the original refinement layout cases pass in both engines, including exactly four projects/six skills/six learning/two events/four contacts and the 375px menu. Actual [Chrome](../evidence/phase04/chrome-375-kk-dark-menu.png) and [WebKit](../evidence/phase04/webkit-375-kk-dark-menu.png) menu captures were inspected. Footer privacy remains reachable, legible and semantically headed.

At 1280px, setting the CSS root font size to 200% yields widths EN 1372, RU 1510, KK 1456 in both engines; language/theme tools extend beyond the right edge. [Chrome capture](../evidence/phase04/chrome-text-200-viewport.png), [WebKit capture](../evidence/phase04/webkit-text-200-viewport.png) and [bounds](../evidence/phase04/text-resize-overflow.json) demonstrate it. This is text-enlargement stress, not operation of native browser zoom. At 320 CSS px the reflow-equivalent viewport for 1280px/400% zoom fits; actual native browser zoom was not operated. The mobile Home wordmark is 32×44px, below the design’s 44×44px goal; this alone is not a claim of violating WCAG 2.2 AA’s smaller minimum target rule. Both findings remain open for 04.2 in the [defect register](../testing/DEFECT_REGISTER.md).

Measured text-token minima are 5.49:1 light and 6.27:1 dark; filled-button minima 6.08/7.72 and focus minima 5.53/7.78. These calculations supplement actual stable-state axe and rendered inspection, not replace them. [Actual colors and calculations](../evidence/phase04/contrast-and-theme-chrome.json).

## Performance and network

Lighthouse 13.7.0, separate fresh Chrome profiles, sequential cold navigations, storage reset enabled, mobile 375×812 DPR1, simulated Slow 4G (RTT 150ms, throughput 1638.4kbps), CPU slowdown ×4. Measured at 22:17–22:18 Almaty; machine/browser configuration is recorded in the reports.

| Run | Performance / 100 | LCP | TBT | CLS |
| --- | --- | --- | --- | --- |
| 1 | 100 | 901.538ms | 0ms | 0 |
| 2 | 100 | 901.060ms | 0ms | 0 |
| 3 | 100 | 900.980ms | 0ms | 0 |
| Median | **100** | **901.060ms** | 0ms | 0 |

[Summary and configuration](../evidence/phase04/performance/summary.json), [run 1](../evidence/phase04/performance/run-1.json), [run 2](../evidence/phase04/performance/run-2.json), [run 3](../evidence/phase04/performance/run-3.json). Targets ≥85 and ≤2500ms pass locally. Future free-host performance is unmeasured. Reduced page height was not used as a performance claim.

Static JS is 347,828 bytes (105,611 gzip estimate); CSS 15,267 (4,362 gzip estimate); HTML 736, favicon 307, distributed notices 7,048. The Python server serves uncompressed files: gzip estimates are not claimed transfer sizes. Lighthouse recorded four local requests, all 200, 364,896 transferred bytes including headers, no third-party fetch. Actual runtime network/storage observations are retained for [Chrome](../evidence/phase04/network-and-storage-chrome.json) and [WebKit](../evidence/phase04/network-and-storage-webkit.json). No pageerror was observed in those flows. A separate [runtime diagnostic](../evidence/phase04/runtime-diagnostics.json) exercised all six widths, every locale and theme changes in both engines: no console errors, page errors, failed requests or HTTP error responses. Deliberate favicon aborts belong only to failure-recovery cases.

## Security, privacy, content and release safeguards

Locked npm ci passed; [full dependency audit](../evidence/phase04/npm-audit-all.json) and [runtime audit](../evidence/phase04/npm-audit-runtime.json) report zero vulnerabilities of all severities. [Source/history audit](../evidence/phase04/source-audit.json) scans the public candidate, all reachable Git blobs and initial source archive for defined credential/private-link/path patterns; no matching exposed material or PNG text/EXIF metadata was found. This is a bounded pattern audit, not a guarantee that no possible secret exists. Approved public/noreply author identities were checked. Authorized contact details remain intentional; student/group identifiers remain excluded from frontend source/assets.

Destination guards reject HTTP, javascript/data/file schemes, credential-bearing URLs, unapproved links and mailto headers. External links retain safe native actions and no email/Telegram message was sent. StudyHub stays unlinked; no confidential source URL, certificate scan, portrait, grade or invented competition result is included. The app has no accounts, processing forms, analytics or advertising tracker. Only portfolio.locale and portfolio.theme are app-written preferences; local privacy copy matches observed behavior. Hosting-provider behavior remains a statement of possibility, not a claim about a tested deployment.

Current GitHub and Telegram 200 results replace earlier timeouts as current evidence; LinkedIn 999 remains unresolved. [Browser outcomes](../evidence/phase04/external-browser.json) and [anonymous HTTPS](../evidence/phase04/external-https.json) distinguish service restrictions from wrong destinations. Project README review confirmed Pythoria’s SQLite learning-state database and separate PostgreSQL SQL-practice workspace; the concise portfolio stack makes no contradictory exclusive claim. Owner-confirmed contribution statements remain attributed to the owner rather than independently proven authorship.

[AI-assisted editorial review](EDITORIAL_REVIEW.md) records grammar, terminology, parity, facts and limitations across all catalogs. No human/native-speaker review or approval is claimed. Test dependencies are development-only and registered in [LICENSES](../../LICENSES.md); original runtime notices are present in review output. Review fixtures and incomplete public locale approval are rejected by real negative contract tests.

From a clean detached checkout of a30128e, npm ci and review build exited 0; asset SHA-256 values exactly match the tested review. Production build exited 1 for the real missing final owner locale approval. Root src/index.html remains absent and no stale release is served. The guard was not bypassed, approvedLocales remains empty, and review data was not promoted into production.

## Remaining work and boundary

Phase 04.1 evidence collection is complete within the available local environment. Release readiness is not complete. Phase 04.2 must address/retest the two application findings and resolve or explicitly disposition WebKit focus compatibility. Independent peer testing, final owner translation review, unavailable browser/device checks, production build/audit and hosted verification remain outstanding. Required genuine debugging/refactoring/review AI exchanges and teacher checkpoints are still pending; this real Testing exchange is not split into fabricated activities.

The owner needs one consolidated EN/RU/KK review of [current content](../content/OWNER_REVIEW_DRAFT.md), one actual independent peer session, and real-device/browser plus LinkedIn verification where available. Teacher clarification is still needed for Codex’s unavailable public project URL and actual supervision evidence. No merge, deployment, v1.0 tag, final hand-in binaries or Phase 04.2 application fix was performed.

Methodology references: [Playwright projects](https://playwright.dev/docs/test-projects), [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing), [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring). These describe tools; results above come from actual project artifacts.
