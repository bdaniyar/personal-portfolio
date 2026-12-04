# Phase 04.3 targeted refactoring

December 5, 2026 (Asia/Almaty). Branch test/phase-04-quality, starting at 4eb8169. This is the genuine Refactoring exchange. Phase 04.1/04.2 evidence remains historical; this phase does not perform the separate agentic review, merge, deployment, final submission or v1.0.

## Selected changes and actual findings

| ID / location | Previous implementation and observed issue | Selected change and rationale | Behavior to preserve / actual evidence |
| --- | --- | --- | --- |
| RF-043-01 · SiteHeader.tsx | CSS uses a font-sensitive container query while JavaScript listened to a viewport matchMedia breakpoint. In both engines, an open wide menu retained aria-expanded=true while hidden after 200% root text or a narrower header container; returning to wide mode reopened it without user activation. | Observe only the active disclosure button with ResizeObserver while its menu is open. Close if the button no longer has rendered rectangles. Disconnect with the existing menu listeners. CSS is the single source of the rendered mode; no duplicated breakpoint or polling. | Preserve normal disclosure, same-mode resizing, Escape focus and outside-click behavior. [Before observation](../evidence/phase04-3/header-before.json); focused transition cases cover both directions, return, text size, viewport and container changes in every locale/theme. |
| RF-043-02 · content/indexes.ts and both section modules | Project/technology maps were local to ProfessionalSections while repository/demo/contact and certificate references used repeated array.find calls in separate render paths. | Build four typed ReadonlyMap indexes once for the selected static review/public data. Reuse the indexes for project, technology, link and achievement references; keep missing references undefined. Unique IDs are already checked by unchanged build validation. | Same order, wording, optional-link behavior, certificate association and destination safety checks. No content-model capability is removed. Existing real-content/teacher/link/privacy regressions and rendered before/after comparison verify preservation. No speed claim is inferred from replacing find. |
| RF-043-03 · styles/site.css | Tailwind’s default scan included tests. The new test label “container size” alone added 272 bytes of unused .container rules to production CSS; baseline test words also generated unused .visible/.outline utilities. | Scope source detection to frontend/src with @import "tailwindcss" source("../"). Test labels no longer control the site’s CSS. All existing authored rules and app class names are retained. | Same approved appearance and focus styling. [Actual CSS/bundle comparison](../evidence/phase04-3/bundle-comparison.json) and paired full-page captures verify the result. [Official Tailwind source-scoping documentation](https://tailwindcss.com/docs/detecting-classes-in-source-files). |

The header already has an App-level observer for measured header height/anchor offsets. RF-043-01 does not add a second observer on that header: it observes one distinct open trigger, only for the menu lifetime, so display:none from the container query is detected even independently of window/media changes. No new focus move, artificial tabindex or global keyboard handler was introduced. Existing Escape/outside-pointer listeners remain local to an open menu.

## Small before/after examples

```ts
// Before: a separate JavaScript breakpoint and per-render reference searches.
const viewport = window.matchMedia('(min-width: 80rem)')
const repo = portfolio.links.find(link => link.id === project.repositoryLinkId)

// After: the rendered trigger determines whether the disclosure still belongs on screen.
const layout = new ResizeObserver(() => {
  if (!trigger?.getClientRects().length) setMenu(null)
})
const repo = contentById.links.get(project.repositoryLinkId ?? '')
```

The map lookup does not authorize links. Existing PublicLink and Contact still call safeDestination, and content/reference/approval/fixture validation remains unchanged. Indexes use the build-selected alias; locale switching translates existing keys and does not mutate the static records.

## Changes deliberately rejected

- A global navigation store, reducer, custom breakpoint service or polling loop: more state and lifecycle work than observing one rendered trigger.
- Rewriting App navigation/scroll/language preference effects or introducing generic hooks: no additional reproduced defect or useful simplification in this scope.
- Removing MediaFrame, optional media/demo/date/content fields, or full ISO date handling merely because the current portfolio has no photos: these support documented content/failure requirements.
- Abstracting two different disclosure buttons or all section components into a broad configuration layer: the current explicit markup preserves semantics and is easy to follow.
- Rewriting security-sensitive destination/content validation: existing checks are already shared and are preserved with negative regression coverage.
- Adding/removing runtime dependencies: all four direct runtime libraries are used. No package/lockfile change or new dependency is needed. TypeScript already enforces unused locals/parameters.

## Execution history

The first complete run after RF-043-01/02 passed all 80 scenarios. It is retained separately as an intermediate run. The final run after RF-043-03 and the actual production/render/clean-build results follow.

The known Firefox profile environment, LinkedIn restriction, missing physical devices, independent participant and hosted HTTPS remain unexecuted/unresolved as recorded in Phase 04.2. They are not retried or relabeled as successful here. Owner EN/RU/KK publication approval persists; no native-speaker or teacher review is invented.

## Final behavior-preservation evidence

Code and current production output: **9d7af98**. macOS 27.2.1, Chrome 158.0.8127.89, bundled WebKit 27.2, Node 22.22.0, npm 10.9.4, Playwright 1.65.1 and axe-core 4.14.1. No package/lockfile changed. Mobile widths are desktop emulation.

| Actual check | Result | Evidence |
| --- | --- | --- |
| TypeScript, review and production builds | PASS; both static targets build with validated data | Actual command logs and clean record |
| Final complete Chrome/WebKit suite | **80 PASS / 0 FAIL / 0 SKIP**, 127.381s; **40 per engine**, including all previous 37 | [Current results](../evidence/phase04-3/review-results.json) |
| Actual production compatibility subset | **22 PASS / 0 FAIL / 0 SKIP**, 36.390s; 11 per engine | [Production results](../evidence/phase04-3/production-results.json) |
| Teacher compatibility | **3/3 per engine**, both targets; all eight exact markers, 375/1440px and language/menu controls | Current review/production summaries |
| New rendered-mode regression | 36 locale/theme/browser/change groups; both directions close, no reopen on return, same-mode resize preserves open menu, Escape restores focus | [Measured test observations](../evidence/phase04-3/navigation-mode-results.json) |
| Existing header fixes | All six default widths including 320/375px fit; 200% text at 1280px fits both engines/all locales/themes; actual Home anchor ≥44×44 | Full retained debugging/refinement cases; [bounds](../evidence/phase04-3/enlarged-header-bounds-chrome.json) |
| Accessibility | **0 violations in 30 current axe states**; native Chrome Tab/WebKit Option+Tab, visible focus, Escape, headings and reduced motion pass | [Chrome axe](../evidence/phase04-3/axe-summary-chrome.json), [WebKit axe](../evidence/phase04-3/axe-summary-webkit.json), current scenario summaries |
| Render/content comparison | All 12 paired body markups and page dimensions match. Eleven initial full-page images are pixel-identical; one small capture difference was investigated as described below | [Pixel/DOM comparisons](../evidence/phase04-3/render-comparison.json) |
| Clean production reproducibility | npm ci, review build and production build exit 0 from clean 9d7af98 checkout; all five output files byte-identical | [Clean record](../evidence/phase04-3/clean-production.json) |
| Release/privacy safeguards | Only five registered current static files; no actual review copy/noindex/submission identifier/local path; runtime notice exact. Existing negative approval/link/fixture and local storage/network cases pass | [Artifact audit](../evidence/phase04-3/production-artifacts.json), [preserved sources](../evidence/phase04-3/preservation-checks.json) |
| Official sources and Git | Exact schemas, 59 unchanged baseline records, matching 186 locale keys, evidence links and clean diff validation pass | npm run check:submission; git diff --check |

The six open-menu axe states retain contrast checks marked incomplete for text behind the panel, as in Phase 04.2; zero violations does not mean those incomplete checks automatically passed. The sampled scans are not a full WCAG certification. No native Safari/device/peer/hosted result was generated.

The initial strict screenshot helper exited nonzero for Chrome 768px/KK/dark: 202 of 4,333,056 pixels differed (about 0.00466%), while dimensions and body markup were identical. Both full-page images were visually inspected without a layout/content difference. Three new independent captures per version produced the **same two decoded pixel variants in both baseline and current code**, supporting capture/rasterization variability rather than a version-specific change. [Difference bounds](../evidence/phase04-3/render-difference.json) and [repeat observations](../evidence/phase04-3/render-repeat.json) retain the mismatch and individual nonidentical pairs; universal pixel identity is not claimed. The initial image helper also lacked Pillow, so existing system/Python tools were used without installing a dependency.

CSS changed from **15,374 to 15,002 bytes**; the temporary test-driven .container addition is absent. JS changed from **346,325 to 346,404 bytes** (+79 bytes, about 0.023%). No material loading/rendering change was identified: the open-menu observer is inactive on initial closed-menu load, data/index changes are tiny and static, and the paired DOM/layout checks preserve the approved presentation. Lighthouse was therefore **not rerun**; the Phase 04.2 100 / 0.902s result remains historical, not a new measurement. No unmeasured speed improvement is claimed.

## Official status and remaining work

Acceptance stays **17 PASS / 0 FAIL / 6 PENDING out of 23**. All **19/19 criteria remain mapped: 16 local PASS and 3 PENDING**. This refactoring did not execute missing peer, device/browser or hosted portions. TC-06, TC-11, TC-17, TC-18, TC-21 and the final hosted part of TC-23 remain incomplete; AC-08, AC-18 and AC-19 still need their composite release evidence. Previous performance evidence is retained with the unchanged nonmaterial performance scope.

The official CSV retains all prior 27 records and appends three actual supplemental refactoring executions (T-31–33). It now has 30 historical/executed rows, including the original T-14 FAIL and its earlier successful retest; this is not 30 independent complete cases. Requirements, content-model capabilities, approval flags, locale files, storage/link validation, package inputs, original tag and all historical reports remain intact.

The code is ready for the **separate Phase 04.4 agentic review**. That review is not performed or marked complete here. Real release blockers remain independent peer testing, missing browser/device environments, LinkedIn’s known service restriction, teacher checkpoints/platform handoff, hosted HTTPS/privacy verification and later final submission work. No new owner content approval or routine implementation confirmation is needed.

[Actual Refactoring exchange](../../ai/exchange-05.md), [source checksums](../evidence/phase04-3/SOURCE_SHA256SUMS.txt), [evidence checksums](../evidence/phase04-3/SHA256SUMS.txt). Raw captures/logs and exact prompt/response remain private; public summaries retain source JSON hashes. Local verification servers were stopped. The branch is pushed for review; PR #4 is unmerged and no deployment, final hand-in files or v1.0 were created.

Reproduction:

```sh
npm run typecheck
npm run build:review
npm run test:quality -- --project=chrome --project=webkit
PORTFOLIO_TEST_TARGET=production npm run test:quality -- --project=chrome --project=webkit --grep 'official markers|375px menu|DEF-041|COMP-041|RF-043|TC-23|release contracts'
npm run build
npm run check:submission
python3 scripts/audit-source.py --output docs/evidence/phase04-3/source-audit.json
```
