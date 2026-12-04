# Phase 04.2 debugging and regression verification

Engineering verification: December 5, 2026, Asia/Almaty. Continued on test/phase-04-quality from 8548385. Phase 04.1 results remain historical and unchanged. Actual owner publication approval was received December 4 at 23:56:35 Almaty; [receipt](../content/PUBLICATION_APPROVAL.md). No native-speaker review is invented. No Phase 04.3, deployment, merge or v1.0 is authorized by this work.

## Confirmed root causes and corrections

DEF-041-01: the header’s wide navigation was enabled by a viewport media query at 80rem. Media-query rem uses the initial font size; increasing the CSS root font to 32px therefore doubled much of the navigation text while leaving desktop navigation enabled at a 1280px viewport. Fixed using an inline-size container on the header and an 80rem container query for its wide layout. The query follows the actual enlarged root font, selecting compact navigation at 1280px/200%. Essential language/theme controls remain visible and text enlargement is unrestricted. Contact-grid breakpoints retain their existing media-query behavior.

DEF-041-02: the mobile name is intentionally hidden and the anchor previously inherited the 32px icon width; only its height had a minimum. The anchor itself now has min-width/min-height 44px, centered content and no flex shrinking. Reducing the default header gap from 8px to 4px makes the larger real target fit at 320px without hiding language/theme/menu controls.

[Actual current before measurements](../evidence/phase04-2/before-measurements.json) reproduced EN 1372, RU 1510, KK 1456 at 1280px/200% in Chrome and WebKit, plus 32×44px Home anchors. Initial post-fix probes in both engines give 1280px for every locale, compact navigation, and a 44×44px Home target at 320px with no horizontal overflow. Full regression evidence follows after completion; no future result is assumed.

## WebKit compatibility investigation

An app-scoped AppleKeyboardUIMode=2 probe allowed Tab to reach native buttons but did not enable links. The legacy WebKitTabToLinksPreferenceKey did not enable ordinary Tab for the WKWebView; process-argument injection was rejected by Playwright. Every temporarily changed app-scoped preference was restored and no global/Safari preference was changed.

With completely unmodified preferences, the native macOS Option+Tab shortcut (Alt+Tab in Playwright) reaches the initial skip link, Home and language/theme/menu controls; Option+Shift+Tab traverses backward. [Independent native HTML and actual app probe](../evidence/phase04-2/webkit-platform-tab.json). This matches [Playwright’s platform guidance](https://github.com/microsoft/playwright/issues/5609) and [Apple WKPreferences documentation](https://developer.apple.com/documentation/webkit/wkpreferences/tabfocuseslinks). Plain Tab behavior remains the platform policy rather than an application-only defect. No tabindex ordering, page key listener or forced application focus was added.

The regression helper sends the platform’s native shortcut. Original skip-path assertions now require actual keyboard focus and no longer fall back to programmatic focus. A separate traversal case verifies initial access, visible outlines, backward order, keyboard locale activation/retention, theme, Escape and mobile navigation to a focused destination heading. Mouse-focus assumptions in locale/teacher cases were corrected to focus a real control then activate Space, preserving the keyboard retention requirement and unchanged text/marker assertions. The old failing Phase 04.1 evidence is preserved.

## Execution record

The first attempted suite stopped before any browser scenario because a test-only BrowserName type was not exported by this installed package. The helper now uses the browser fixture’s explicit string union. This was a testing infrastructure error, not an application regression. Its actual log is preserved privately. Final runs and acceptance adjudication are recorded below after execution.

Firefox was retried once with the supported installed headless executable and still exited “Could not find profile folder.” No further identical retries or Firefox compatibility claim were made. Physical devices, actual Safari/Edge and independent peer/hosted checks remain outside the executed evidence.

## Final regression and build results

Chrome 158.0.8127.89 and bundled WebKit 27.2 on macOS 27.2.1; Node 22.22.0, npm 10.9.4, Playwright 1.65.1, axe-core 4.14.1. The machine and dependency inputs match Phase 04.1. No new package was installed into the working checkout. Mobile widths are desktop emulation, not physical-device sessions.

| Executed check | Actual result | Evidence |
| --- | --- | --- |
| TypeScript and review build | PASS; 59 modules; run before each full test-managed server | Actual private command logs and clean-checkout command record |
| Complete review suite | **74 PASS / 0 FAIL / 0 SKIP**, 116.097s; 37 per engine | [Actual per-scenario summary](../evidence/phase04-2/review-results.json) |
| Production subset | **16 PASS / 0 FAIL / 0 SKIP**, 30.465s | [Actual summary](../evidence/phase04-2/production-results.json) |
| Retained baseline | Original 17 scenarios retained; now all 17 pass per engine | Review summary; keyboard assertions corrected as explained above |
| Teacher compatibility | **Chrome 3/3 PASS; WebKit 3/3 PASS**, including 375px, 1440px, all eight regions, locales/local assets and menu | Both review and actual production summaries |
| DEF-041-01 | 12 locale/theme/engine observations at 1280px/200% root text all measure **1280px**; tools stay in bounds and do not overlap; compact navigation operates | [Chrome](../evidence/phase04-2/enlarged-header-bounds-chrome.json), [WebKit](../evidence/phase04-2/enlarged-header-bounds-webkit.json) |
| DEF-041-02 | At least **44×44px** actual anchor in 72 default width/locale/theme/engine states, including exactly 44×44 at 320/375; no horizontal overflow | [Chrome](../evidence/phase04-2/home-target-bounds-chrome.json), [WebKit](../evidence/phase04-2/home-target-bounds-webkit.json) |
| Native keyboard | Initial skip access, visible focus, forward/reverse order, each locale, theme, menu, Escape and heading focus pass without forced initial focus | [Chrome](../evidence/phase04-2/native-keyboard-path-chrome.json), [WebKit](../evidence/phase04-2/native-keyboard-path-webkit.json) |
| Production build | PASS; approved public data promoted to root src; no noindex/review data promoted | [Actual five-file audit](../evidence/phase04-2/production-artifacts.json) |
| Clean checkout | 67da747: npm ci, build:review and build all exit 0; all five production files have identical SHA-256 values | [Clean production record](../evidence/phase04-2/clean-production.json) |
| Official validation | PASS; 59 unchanged baseline records, 27 executed/historical CSV rows, 186 keys per locale and current document links | npm run check:submission |

Both confirmed findings are VERIFIED FIXED in code commit **67da747** on test/phase-04-quality. The content files are unchanged except for the actual approvedLocales receipt flag. No factual or translation rewrite was necessary.

## Visual inspection, zoom and accessibility

The actual [Chrome Russian dark](../evidence/phase04-2/chrome-enlarged-ru-dark.png) and [WebKit Kazakh dark](../evidence/phase04-2/webkit-enlarged-kk-dark.png) captures were viewed: all header controls fit, enlarged text is legible, destination headings clear the sticky header and translated content is not overlapped. Other EN/RU/KK dark captures are retained beside them. Public screenshot metadata was removed losslessly; originals remain private.

Thirty stable-state axe scans across desktop/mobile, all three locales, both themes and open menus have **zero violations**. The six open-menu states still have contrast checks marked incomplete for hero text occluded by the panel; they are not falsely counted as automatic contrast passes. This is the same understood overlap case as Phase 04.1. Visible menu text and actual token contrast are inspected independently. [Chrome scans](../evidence/phase04-2/axe-summary-chrome.json), [WebKit scans](../evidence/phase04-2/axe-summary-webkit.json), [contrast values](../evidence/phase04-2/contrast-and-theme-chrome.json). No axe rule or legitimate assertion was disabled. Passing the sampled checks is not a full WCAG certification.

Native Chrome zoom was exercised through the actual application UI, not by CSS or device emulation. The browser visibly reported 200% for EN/dark and 400% for RU/dark and KK/dark/light. Language/theme controls fit and operated; the Kazakh compact menu opened and Escape closed it with focus returning to its trigger. Original zoom 80% was restored and the owned QA tab closed. [Exact observation scope](../evidence/phase04-2/native-zoom.json). No native zoom DOM geometry was collected; automated root-font/viewport measurements above are separate. No screenshot containing unrelated browser tabs/profile chrome was published. Native Safari zoom and physical-device usability remain untested.

The CSS explanation is supported by [W3C media-query units](https://www.w3.org/TR/mediaqueries-5/#units) and [container-query units](https://www.w3.org/TR/css-contain-3/), as well as the controlled before/after measurements; no arbitrary fixed pixel breakpoint was introduced to hide the symptom.

## New production performance and security observations

Three fresh isolated Lighthouse 13.7.0 mobile Chrome profiles measured actual root production output. Settings match the original method: simulated Slow 4G, RTT150ms, throughput1638.4kbps, CPU×4, mobile375×812 DPR1, storage reset enabled and no concurrent browser test run.

| Run | Performance | LCP |
| --- | --- | --- |
| 1 | 100 | 903.0104ms |
| 2 | 100 | 901.6043ms |
| 3 | 100 | 901.6757ms |
| Median | **100** | **901.6757ms** |

[New summary/configuration](../evidence/phase04-2/performance/summary.json) and full run JSON beside it preserve all original Phase 04.1 measurements. The targets pass on this local production candidate; future hosting remains unmeasured. The measurement script now accepts a separate output path and records the actual Git candidate rather than a stale fixed label.

Current [full npm audit](../evidence/phase04-2/npm-audit-all.json) and [runtime audit](../evidence/phase04-2/npm-audit-runtime.json) report zero vulnerabilities at every severity. [Source/history/evidence audit](../evidence/phase04-2/source-audit.json) is a bounded pattern scan, not a guarantee that no possible secret exists. Root production output has only five registered files, no actual review fixture strings, no submitted student/group identifier, no local path and the exact retained runtime notice. Both public input validation and negative unapproved-locale/review-fixture tests remain enforced.

An initially overbroad artifact probe matched review.notice inside the generic property preview.noticeKey in shared renderer code. The actual public data has no preview record, no review catalogs and no fixture copy. The audit was corrected to compare actual fixture strings/data and the rendered production state; no application workaround was necessary. A normal staged diff check also warned about the copied third-party notice’s existing final blank line. The distributed notice is byte-identical to its source, so it was preserved. Human-edited files pass git diff --check; the exact-copy generated notice is the documented whitespace-only exception, not an omitted license or an application defect.

[Production Chrome network/storage](../evidence/phase04-2/production-network-chrome.json) and [WebKit](../evidence/phase04-2/production-network-webkit.json) confirm first-party app requests and only portfolio.locale/portfolio.theme; no page errors in those flows. Contact/project href checks passed unchanged. The exact LinkedIn destination https://www.linkedin.com/in/bdaniyar/ was read from production and retried in isolated Chrome: HTTP999, redirect to the same profile without trailing slash; [actual result](../evidence/phase04-2/linkedin-retry.json). The link stays approved and unchanged. No email or message was sent.

## Latest acceptance adjudication

**17 PASS / 0 FAIL / 6 PENDING out of 23 complete cases.** This updates TC-12 (fixed/retested accessibility), TC-19 (actual local production/source/license/security audit), TC-20 (successful clean production build) and TC-22 (unchanged catalog parity plus actual owner approval). Other previous local PASS cases were retained/retested by the current regression suite. The historical Phase 04.1 report and CSV failure are preserved.

| Complete cases | Latest result / exact missing scope |
| --- | --- |
| TC-01–05, TC-07–10, TC-12–16, TC-19, TC-20, TC-22 | PASS for the complete applicable local candidate scope |
| TC-06 | PENDING: LinkedIn remains externally restricted; other exact destinations/actions verified |
| TC-11 | PENDING: emulated widths pass; physical-device portion NOT_RUN |
| TC-17 | PENDING: independent participant NOT_RUN; existing protocol ready |
| TC-18 | PENDING: Firefox launch unavailable; actual Safari/Edge/iOS/Android NOT_RUN |
| TC-21 | PENDING: hosted HTTPS NOT_RUN |
| TC-23 | PENDING: local production privacy passes; final hosted privacy/redirect retest NOT_RUN |

All **19/19 criteria are mapped**; **16 current local PASS, 0 FAIL, 3 PENDING**. AC-14 now has genuine native-platform keyboard evidence, recorded in T-24; AC-08 still needs hosted contact/privacy, AC-18 needs the real peer, and AC-19 needs deployment and the full release/browser matrix. Local results do not imply those missing preconditions were met.

The official CSV is append-only for this debugging run: 27 genuine historical/executed records, 26 PASS and the retained historical T-14 FAIL. New T-24 is its successful retest; T-25–30 record the executed accessibility, production audit/build, owner approval, performance and narrow privacy subcheck. This row count is not a count of independent complete test cases. All original 59 requirement/story/criterion records remain byte-identical.

## Evidence, Git and remaining boundary

Code/approval/static output: 67da747. QA measurement/validation follow-up: 47de163. Later evidence commits on the same branch retain source, hashes and this report. [Source checksums](../evidence/phase04-2/SOURCE_SHA256SUMS.txt), [evidence checksums](../evidence/phase04-2/SHA256SUMS.txt), [defect register](../testing/DEFECT_REGISTER.md), [official records](../tests.csv), [real Debugging exchange](../../ai/exchange-04.md). Raw reports/logs and exact prompt/approval steering remain ignored and private; public summaries retain original JSON hashes. Teacher, peer or native-speaker evidence is not fabricated.

The owner no longer owes content approval or routine implementation confirmations. Remaining real inputs are one independent participant, missing physical/browser verification, and actual teacher checkpoints/platform handoff clarification. Separate genuine refactoring and agentic-review activities remain future work. This task stops at Phase 04.2: no PR #4 merge, Phase 04.3, deployment, v1.0 or final submission binaries were created.

Reproduction (stop an existing server on 4173 before test-managed runs):

```sh
npm run typecheck
npm run build:review
npm run test:quality -- --project=chrome --project=webkit
PORTFOLIO_TEST_TARGET=production npm run test:quality -- --project=chrome --project=webkit --grep 'official markers|375px menu|DEF-041|COMP-041|TC-23|release contracts'
npm run check:submission
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory src
# In another terminal, select a fresh output directory to retain historical measurements:
node scripts/measure-performance.mjs --output docs/evidence/phase04-2/performance
python3 scripts/audit-source.py --output docs/evidence/phase04-2/source-audit.json
```
