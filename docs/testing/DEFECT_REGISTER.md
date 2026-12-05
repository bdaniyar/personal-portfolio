# Phase 04.1 defect register

December 4, 2026. Application baseline f733de1. No application fix was made in Phase 04.1. Both findings were subsequently fixed and verified in Phase 04.2; the original observations remain below. Severity reflects this project, not a formal WCAG conformance ruling.

| ID | Severity / scope | Reproduction, expected and actual | Evidence | Disposition / retest |
| --- | --- | --- | --- | --- |
| DEF-041-01 | Medium · header text enlargement | At 1280×900 in Chrome or WebKit, open each locale and set document.documentElement.style.fontSize to 200%. Expected: all header tools fit or wrap. Actual: horizontal widths EN 1372, RU 1510, KK 1456; language/theme tools extend beyond the viewport. Native browser zoom was not operated; this confirms a CSS text-enlargement stress defect. | [Bounds](../evidence/phase04/text-resize-overflow.json), [Chrome](../evidence/phase04/chrome-text-200-viewport.png), [WebKit](../evidence/phase04/webkit-text-200-viewport.png), final semantic-case failures | VERIFIED FIXED · 67da747, December 5. Container query selects compact navigation at enlarged text. All locales/themes give 1280px; native Chrome 200/400% inspected; six default widths and teacher markers pass. [Retest](../phase-04-2/VERIFICATION_RESULTS.md). |
| DEF-041-02 | Low · project touch-target goal | At 320/375px, inspect .wordmark anchor. Expected project target at least 44×44px. Actual mobile Home target is 32×44px in both engines/all locales; visible icon has no horizontal expansion. This does not by itself establish a WCAG 2.2 AA 24px minimum-target violation. | [Final failures](../evidence/phase04/playwright-final-summary.json), [375px capture](../evidence/phase04/chrome-375-kk-dark-menu.png) | VERIFIED FIXED · 67da747, December 5. Anchor min-width/min-height 44px; compact gap preserves 320px. Actual Chrome/WebKit bounds ≥44×44 in 72 locale/theme/width states; native anchor action/heading focus pass. [Measurements](../evidence/phase04-2/home-target-bounds-webkit.json). |

## Compatibility and infrastructure observations

| ID | Observation | Disposition |
| --- | --- | --- |
| COMP-041-01 | WebKit default Tab does not initially focus the skip anchor; mouse clicks do not leave native language buttons focused. Four retained baseline scenarios and the new semantic case fail those assertions. An isolated native HTML anchor/button shows the same host policy. Focused controls plus Space, direct navigation and heading focus work. | RESOLVED for tested macOS WebKit platform path · native Option+Tab/Option+Shift+Tab traverses skip, controls and menu; keyboard activation/retention, Escape and destination focus pass without a forced initial focus. Plain Tab/mouse focus are native policies; no app workaround. Actual Safari/device matrix remains pending. Original tests/failures retained. [Native reproduction](../evidence/phase04/webkit-native-focus.json). |
| ENV-041-01 | Installed Firefox exits “Could not find profile folder.” Default temporary path, an owned /tmp path and owned persistent cache profile all fail. | Browser testing unavailable; no app verdict. Do not replace with the browser-free contract PASS. Retry on a working Firefox environment. |
| EXT-041-01 | LinkedIn returns HTTP 999 in Chrome and anonymous HTTPS. Other current approved HTTPS destinations return 200. | Restricted external-service verification, not demonstrated incorrect URL. Owner/manual navigation still needed. |
| HARNESS-041-01 | Immediate axe scan during the 120ms theme transition sampled transient colors; the initial contrast helper could not parse minified #fff. | Testing infrastructure corrected; stable diagnostic and final scans pass. No rule suppression or app change. Initial results retained. |

The final run has six failing scenarios but two confirmed application findings: multiple assertions/scenarios can expose the same cause. No fabricated fix, human observation or approval is recorded. See [complete results](../phase-04/VERIFICATION_RESULTS.md) for raw counts and remaining acceptance scope.

## Phase 04.2 retest record

December 5: all 74 Chrome/WebKit review scenarios pass, plus 16 production scenarios; zero skips. Original 17 baseline scenarios retained, with justified native keyboard/mouse-focus assertion corrections. All six teacher cases pass across the two engines. Firefox’s single new retry still cannot find a profile; LinkedIn’s exact approved URL still returns 999. No separate native-speaker, peer or hosted result is invented. [Complete debugging results and commit](../phase-04-2/VERIFICATION_RESULTS.md).

## Phase 04.3 maintainability follow-up

RF-043-01 reproduced stale open-menu state when CSS changed modes without the old media query changing. 9d7af98 removes that duplicate breakpoint and observes only the active rendered trigger. Both engines pass the new transition cases across text/viewport/container changes and all retained regressions. Earlier DEF-041 findings remain VERIFIED FIXED. [Actual before/after and preserved behavior](../phase-04-3/REFACTORING_REPORT.md). This is refactoring verification, not the separate agentic review.

## Phase 04.4 independent review follow-up

IR-044-01 is a newly reproduced current accessibility defect: Tab leaves the expanded compact menu and focuses an action completely behind it. IR-044-02/03/05 are conditional supported-content/checker defects absent from the approved text-only/year-only records. Original findings are preserved in7e9df43. All four are VERIFIED FIXED in final c60187c, with genuine before failures and final 88review/30 production plus4checker PASS evidence. The intermediate WebKit pointer regression (85 PASS/3 FAIL) was fixed rather than suppressing tests. IR-044-04's dormant media integration gap is explicitly deferred and remains documented; no current approved asset is missing. [Original review](../phase-04-4/INDEPENDENT_REVIEW_ORIGINAL.md), [decisions](../05_ai_review.md), [actual results and limitations](../phase-04-4/REVIEW_REPORT.md). Original DEF/COMP/ENV/EXT observations above remain historical and intact.

## Phase 05 integration finding

DEP-05-01 · confirmed timing defect, low severity, FR-13/AC-16. On initial main a1adbab, WebKit can miss a system-theme change between initial state reads and passive-effect subscription. Fullreview87PASS/1FAIL; five isolatedrepeats4PASS/1FAIL; controlled two-snapshot fixture fails bothengines. Fix9303ef9 reconciles media state after registering its listener, preserving explicit preference. VERIFIED FIXED in final main ee6488f:12/12 focused repeats,90/90 full review and34/34 production. [Actual failure/fix/retest](../phase-05/INTEGRATION_AND_VERIFICATION.md). Existing findings, failures and independent review wording remain unchanged.

## Phase 05 hosted observations

HARNESS-05-01 · initial actual HTTPS run13PASS/1FAIL retained. Rapid document replacement cancelled17 Chrome background favicon requests, although all five remote hashes matched. A separate stable visit returned favicon200/correctSHA and zero failed requests. The verifier now retains exact client cancellations separately and strictly checks a fresh stable visit; any other failed request still fails. Two subsequent runs each pass14/14. Screenshot capture also now waits for theme transitions; stable axe scans already did. No application change or reupload. [Actual before/probe/retests](../phase-05/HOSTED_VERIFICATION.md).

EXT-041-01 remains unresolved: actual hosted LinkedIn click returns999/sign-in wall. Telegram's hosted browser click did not complete within the timeout despite an earlier HTTPS200. Native Safari supplies limited hosted desktop observations, but a later automation input failure/reset provides no keyboard verdict. HTTP200 without forcedHTTPS/HSTS and provider-cookie flags are retained hosting limitations. No new application defect was demonstrated in executed hosted scope; physical-device, peer and complete browser/teacher observations remain pending.
