# Phase 04.1 defect register

December 4, 2026. Application baseline f733de1. No application fix was made in Phase 04.1; both confirmed findings are OPEN for Phase 04.2. Severity reflects this project, not a formal WCAG conformance ruling.

| ID | Severity / scope | Reproduction, expected and actual | Evidence | Disposition / retest |
| --- | --- | --- | --- | --- |
| DEF-041-01 | Medium · header text enlargement | At 1280×900 in Chrome or WebKit, open each locale and set document.documentElement.style.fontSize to 200%. Expected: all header tools fit or wrap. Actual: horizontal widths EN 1372, RU 1510, KK 1456; language/theme tools extend beyond the viewport. Native browser zoom was not operated; this confirms a CSS text-enlargement stress defect. | [Bounds](../evidence/phase04/text-resize-overflow.json), [Chrome](../evidence/phase04/chrome-text-200-viewport.png), [WebKit](../evidence/phase04/webkit-text-200-viewport.png), final semantic-case failures | OPEN · Fix responsive header constraints in 04.2; repeat root-font stress in all locales, native zoom where possible, default six-width layout and teacher markers. No fixed/retested result yet. |
| DEF-041-02 | Low · project touch-target goal | At 320/375px, inspect .wordmark anchor. Expected project target at least 44×44px. Actual mobile Home target is 32×44px in both engines/all locales; visible icon has no horizontal expansion. This does not by itself establish a WCAG 2.2 AA 24px minimum-target violation. | [Final failures](../evidence/phase04/playwright-final-summary.json), [375px capture](../evidence/phase04/chrome-375-kk-dark-menu.png) | OPEN · Expand actual clickable target in 04.2 and repeat bounds/menu/heading-focus checks. No fix or retest yet. |

## Compatibility and infrastructure observations

| ID | Observation | Disposition |
| --- | --- | --- |
| COMP-041-01 | WebKit default Tab does not initially focus the skip anchor; mouse clicks do not leave native language buttons focused. Four retained baseline scenarios and the new semantic case fail those assertions. An isolated native HTML anchor/button shows the same host policy. Focused controls plus Space, direct navigation and heading focus work. | OPEN compatibility investigation, not proven app-only defect. Actual Safari keyboard settings/device behavior need review. Original tests/failures retained. [Native reproduction](../evidence/phase04/webkit-native-focus.json). |
| ENV-041-01 | Installed Firefox exits “Could not find profile folder.” Default temporary path, an owned /tmp path and owned persistent cache profile all fail. | Browser testing unavailable; no app verdict. Do not replace with the browser-free contract PASS. Retry on a working Firefox environment. |
| EXT-041-01 | LinkedIn returns HTTP 999 in Chrome and anonymous HTTPS. Other current approved HTTPS destinations return 200. | Restricted external-service verification, not demonstrated incorrect URL. Owner/manual navigation still needed. |
| HARNESS-041-01 | Immediate axe scan during the 120ms theme transition sampled transient colors; the initial contrast helper could not parse minified #fff. | Testing infrastructure corrected; stable diagnostic and final scans pass. No rule suppression or app change. Initial results retained. |

The final run has six failing scenarios but two confirmed application findings: multiple assertions/scenarios can expose the same cause. No fabricated fix, human observation or approval is recorded. See [complete results](../phase-04/VERIFICATION_RESULTS.md) for raw counts and remaining acceptance scope.
