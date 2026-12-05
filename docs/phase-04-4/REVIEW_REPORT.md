# Independent agentic review and release readiness

December 5, 2026, Asia/Almaty. Phase 04.4 continues test/phase-04-quality from clean **893e551**, with application baseline **9d7af98**. The owner delegates routine technical decisions and has already approved EN/RU/KK publication. This work does not create teacher, native-speaker or independent-human usability observations.

## Review method and scope

A genuine separate read-only subagent, /root/independent_review, started with fork_turns=none and no implementation conversation/history. Actual turn metadata identifies **OpenAI Codex / gpt-6.1-sol**. It inspected current source, tests, content, build/privacy/schema scripts, official working sources and recorded evidence rather than treating earlier PASS results as proof. It made no file changes, installs or builds. It ran the read-only schema checker and one ephemeral-server Chrome keyboard reproduction against the existing production output.

The [complete original response](INDEPENDENT_REVIEW_ORIGINAL.md) was committed as **7e9df43 before application changes**. [Provenance](../evidence/phase04-4/review-provenance.json) records private/public hashes and the trailing-whitespace normalization; no wording or finding was redacted. Untouched private originals remain access controlled. The subsequent [actual clarification](REVIEW_CLARIFICATION.md) is separate and does not overwrite the review.

The primary agent independently reproduced the menu, accepted-but-invisible completed record, invalid-date normalization and binary checker failures before correcting code. It also compared current guidance with the actual source and approval receipt, read the original assignment PDF, updated Submission Guide and official ZIP template separately, and verified the exact JSON/CSV schemas. The reviewer itself did not inspect those attachments or perform full regression; those limits remain in its original words.

| Area | Actual review assessment |
| --- | --- |
| Correctness | Stable fragments, locale/theme/preferences and guarded destinations already have useful coverage. IR-044-01 is a reproduced current keyboard defect; IR-044-02/05 are supported-data defects absent from current approved records. |
| Security/privacy | No demonstrated exploitable issue in the inspected React text, URL, storage and build-gate paths. IR-044-03 makes binary validation robust without exempting identifiers. Fresh dependency/source audits and current production privacy checks are separate evidence below. |
| Accessibility | Expanded compact menu covered the next focused control completely. Fix and native traversal are tested. Sampled axe results retain occluded-text incompletes; actual Safari/devices and a full conformance claim are outside this evidence. |
| Maintainability | Preserve existing components/model and keep changes small. Shared date validation and current editing guidance address actual inconsistencies; optional theme-reset UI and dormant image integration are deferred. |
| Testing | Add meaningful boundary/content/checker regressions. Retain all earlier scenarios and valid assertions, record intermediate failures, and distinguish browser-free rendering contracts from browser flows and complete acceptance cases. |
| Academic | All 59 baseline records and original tag/history preserved. Exact review table and genuine sixth AI activity completed. Human peer, supervision, hosted verification and final hand-in are not inferred from agent activity. |

## Decisions and implemented changes

The authoritative [official table](../05_ai_review.md) records **4 Accepted, 1 Corrected, 2 Rejected**, as delegated engineering decisions.

- **IR-044-01 Accepted:** close each disclosure when focus moves to a real element outside its local trigger/panel boundary. Do not trap or move Tab focus. Internal Tab, forward/reverse exit, center-point visibility, Escape and mixed keyboard/pointer navigation are covered at 375/1440px across locales/themes. Null-related-target pointer transitions are left to existing navigation/outside-pointer handling, preserving WebKit clicks.
- **IR-044-02 Corrected:** the original review offered model narrowing as an alternative. That would violate capability preservation; the reviewer explicitly withdrew it. Retain completed/current/learning-area, reuse the existing translated completed label and omit empty groups. Isolated fixture verifies all three statuses exactly once in EN/RU/KK, then restores and checks approved four previous topics/two current courses in order. No production record or locale changes.
- **IR-044-03 Accepted:** inspect every frontend source/public file as bytes for forbidden submission identifiers. A valid synthetic PNG now reaches the schema result; text/PNG identifier guards still fail clearly. A separate real auditor still flags PNG metadata. This is not a complete metadata/ownership/visible-image privacy inspection and does not bypass public-asset registration.
- **IR-044-05 Accepted:** share exact year/ISO-date and calendar round-trip validation between the content gate and VerifiedDate. Nine malformed/impossible cases, leap-century examples, valid full dates and current years are exercised. Valid UTC presentation is retained; no date package added.
- **IR-044-06 Accepted:** reconcile current contact/OqyAI, approval, output and testing guidance; label design material as historical planning. Update current official references without editing immutable earlier review/test reports.

**IR-044-04 Rejected/deferred for this release:** no current approved portrait/project image is missing. Optional runtime integration is unnecessary now; retain all fields and MediaFrame and explicitly require wiring plus actual image/alt/failure tests before future use. Existing favicon failure coverage is not MediaFrame.onError coverage. **IR-044-07 Rejected:** optional system-theme reset adds unrequested UI/translations beyond FR-13; current OS-following/default, explicit choice, persistence and denied-storage behavior remain tested.

Regression evidence: **aa51dce**. Implementation: **c96f4eb**, WebKit pointer correction **2d37372**, final code/output **c60187c**. A new comment's standalone utility keyword produced unused Tailwind CSS; it was reworded and the final CSS is byte-identical to the prior approved candidate. No style/content/dependency/model capability was removed. [Preservation checks](../evidence/phase04-4/preservation-checks.json).

## Execution history

Before changes, four focused Chrome scenarios failed for the expected menu (two widths), omitted completed entry and normalized impossible date; [actual before summary](../evidence/phase04-4/before-results.json). Binary subprocess suite had 2 PASS/2 FAIL, including the actual UnicodeDecodeError; [actual checker results](../evidence/phase04-4/asset-checker-results.json). These are real failures, not fabricated assignment examples.

The first complete post-fix run had **85 PASS/3 FAIL**: WebKit pointer activation cleared focus without a related target, hiding a keyboard-opened menu before click. Existing enlarged-header, smoke and teacher cases caught it. The handler was corrected without weakening those tests; the new case also exercises mixed input. [Intermediate record](../evidence/phase04-4/review-intermediate-results.json). A subsequent full run passed 88/88, then the final exact candidate was rerun after unused-CSS cleanup. A preliminary artifact probe also overmatched review.notice inside shared preview.noticeKey; the final probe checks exact quoted review keys, actual review strings and the rendered production state rather than a substring.

## Final verified candidate

[Actual environment](../evidence/phase04-4/environment.json): macOS 27.2.1, installed Chrome 158.0.8127.108, bundled WebKit 27.2, Node 22.22.0, npm 10.9.4, Playwright 1.65.1, axe-core 4.14.1. Chrome's installed version is freshly recorded rather than copied from the earlier phase. Mobile widths are desktop emulation; native Chrome Tab and macOS WebKit Option+Tab are used.

| Executed check | Actual result | Evidence |
| --- | --- | --- |
| TypeScript, review build, production build | PASS on final source; production contains five files | Actual command logs; clean build record below |
| Complete retained + new review suite | **88 PASS / 0 FAIL / 0 SKIP**, 137.404s; **44 per engine** | [Final scenario summary](../evidence/phase04-4/review-results.json) |
| Actual root production compatibility | **30 PASS / 0 FAIL / 0 SKIP**, 61.482s; **15 per engine** | [Production summary](../evidence/phase04-4/production-results.json) |
| Teacher compatibility | **3/3 per engine** on both targets; all eight markers, 375/1440px and locale/menu flows | Current review/production summaries |
| New disclosure boundary regression | **24 locale/theme/width/engine groups** verify internal/forward/reverse/Escape/mixed pointer behavior; original 36 rendered-mode transition groups retained | [Actual observations](../evidence/phase04-4/navigation-and-focus-results.json) |
| Supported content contracts | Completed-status fixture renders once and preserves current 4+2 order in every locale. Nine invalid dates rejected and five valid cases accepted by renderer/gate | review.spec.ts and final summaries; date test is browser-free and duplicated by configured projects, not extra browser evidence |
| Real checker subprocess suite | **4/4 PASS**; valid PNG, text identifier, PNG metadata identifier and separate metadata guard | [Before/final results](../evidence/phase04-4/asset-checker-results.json) |
| Accessibility | **Zero axe violations in 30 sampled states**; six open-menu states retain incomplete contrast checks on occluded hero content | [Chrome](../evidence/phase04-4/axe-summary-chrome.json), [WebKit](../evidence/phase04-4/axe-summary-webkit.json); retained native keyboard, reflow, target, contrast and motion scenarios |
| Clean production reproduction | Fresh c60187c checkout: locked npm ci, both builds exit 0; all five root production files byte-identical | [Clean checkout record](../evidence/phase04-4/clean-production.json) |
| Production/privacy/license audit | Five registered files, no actual review keys/copy/noindex/submission identifiers/local paths; runtime notice exact. Current production network/storage checks pass | [Artifact manifest](../evidence/phase04-4/production-artifacts.json), current production summary; [network Chrome](../evidence/phase04-4/network-and-storage-chrome.json), [WebKit](../evidence/phase04-4/network-and-storage-webkit.json) |
| Dependency/source audit | Fresh full and runtime npm audits: **zero vulnerabilities**. Bounded working/history/archive scan: no findings or PNG metadata chunks; 59 baseline records unchanged | [Full](../evidence/phase04-4/npm-audit-all.json), [runtime](../evidence/phase04-4/npm-audit-runtime.json), [source audit](../evidence/phase04-4/source-audit.json); not proof of absence of every possible secret/image issue |
| Official schemas/diff | PASS exact JSON/CSV headers/types, 59 IDs, 186 keys/locale, current evidence/doc links; no fabricated pending CSV rows; human-edited diff clean | Official validator and [source preservation](../evidence/phase04-4/preservation-checks.json) |

The original 40 scenarios per engine remain; four targeted scenarios were added. Render/validation-only contract runs do not establish unavailable Firefox compatibility. Current production JS is 346,776 bytes (+372 from Phase 04.3); CSS remains 15,002 bytes and byte-identical. Approved data, locale bytes, model, source CSS, lockfile and all 59 requirement records are unchanged. No visual redesign, tracking, backend, authentication or dependency was introduced. All owned verification servers are stopped.

### Fresh Phase 04.4 performance

A new final-candidate measurement is useful for the deployment handoff. Three isolated fresh Chrome profiles measured actual root production output with Lighthouse 13.7.0, storage reset, simulated mobile 375×812 DPR1, Slow 4G (150ms RTT/1638.4kbps) and CPU×4. No browser test suite ran concurrently. [Full configuration/runs](../evidence/phase04-4/performance/summary.json).

| Run | Performance | LCP |
| --- | --- | --- |
| 1 | 91 | 2747.4713ms |
| 2 | 100 | 903.1910ms |
| 3 | 100 | 902.0842ms |
| Median | **100** | **903.191 ms** |

The median targets (≥85 and ≤2500 ms) pass. Run 1's 2747.4713 ms exceeds the per-run LCP threshold and is preserved; no cause or universal per-run success is inferred. The Phase 04.2 median 901.6757 ms remains historical. These are local measurements, not hosted performance, and no speed-improvement claim is made.

[Source checksums](../evidence/phase04-4/SOURCE_SHA256SUMS.txt), [public evidence checksums](../evidence/phase04-4/SHA256SUMS.txt), private raw JSON/log hashes in the public summaries. Git history remains intact; normal whitespace checks pass. The unchanged exact third-party notice retains its inherited final blank line; it was not rewritten to silence a warning.


## Acceptance and academic boundary

**17 PASS / 0 FAIL / 6 PENDING out of 23 complete cases. All 19 criteria mapped: 16 local PASS / 0 FAIL / 3 PENDING.** Added scenarios/supplemental CSV rows do not inflate these counts.

| Pending scope | What is genuinely complete locally | Exact missing evidence / Phase 05 action |
| --- | --- | --- |
| TC-06 | Safe approved hrefs and local actions remain verified. Other exact destinations have earlier successful checks. | LinkedIn's latest actual HTTP 999 remains; no new successful destination check claimed. Obtain real human confirmation or retain limitation. |
| TC-11 | Six emulated widths, 320px controls, text enlargement and current menu regression pass. | Physical-device portion NOT_RUN. |
| TC-17 | Existing human protocol is prepared. Agentic code review is now real. | Independent person performing all three usability tasks NOT_RUN; AI review is not that person. |
| TC-18 | Current Chrome and bundled WebKit flows pass using native platform keyboard shortcuts. | Broken Firefox environment unchanged; actual Safari/Edge/iOS/Android NOT_RUN. Do not repeat identical launch attempts. |
| TC-21 | Static production root, assets and fragments operate locally. | Actual InfinityFree HTTPS/redirect/assets/navigation/device checks NOT_RUN. |
| TC-23 | Current local production network/storage/content checks pass. | Final hosted privacy/provider behavior and redirects NOT_RUN. |
| AC-08 / AC-18 / AC-19 | Existing local contact/privacy, performance and source/build portions remain evidenced. | Respectively hosted contact/privacy; real peer; remaining browser/deployment/release matrix. Composite criteria stay pending. |

The CSV retains the historical T-14 FAIL and its successful retest, all original rows and reserved pending criterion IDs. Only actual supplemental executions are appended. [Current case plan](../testing/TEST_PLAN.md), [criterion mapping](../testing/OFFICIAL_TEST_MAPPING.md), [defect register](../testing/DEFECT_REGISTER.md).

[Review exchange](../../ai/exchange-06.md) and [AI register](../ai-evidence/AI_USE_REGISTER.md) now represent all six mandatory activities through actual separate exchanges: planning, implementation, testing, debugging, refactoring and review. Exact private prompt and public complete visible-response/reviewer copies are retained; only disclosed local-path redactions apply. Historical exact prompts/responses are not invented or rewritten. Exchange-04 metadata gained the official Problems found/Changes made headings around its retained correction summary; actual response blocks are unchanged. Owner evaluation of this output remains pending; publication approval persists and no native-speaker review is claimed.

The local candidate is ready to enter **Phase 05**, with the exact pending work above. It is not final-submission complete. [Deployment handoff](DEPLOYMENT_HANDOFF.md) records upload files/checksums and safe PR #4 → quality-branch integration. Owner decisions/actions remain integration authorization, real participant/device/browser access, teacher checkpoints/platform/evidence-handoff clarification and later hosting selection. No repeated personal/content approval is needed. No merge, deployment, final PDFs/slides, final reflection or v1.0 was performed.

Reproduce from source (port 4173 must be free):

```sh
npm --prefix frontend ci
npm run typecheck
npm run build:review
npm run test:quality -- --project=chrome --project=webkit
PORTFOLIO_TEST_TARGET=production npm run test:quality -- --project=chrome --project=webkit --grep 'official markers|375px menu|DEF-041|COMP-041|RF-043|IR-044|TC-23|release contracts'
python3 -m unittest discover -s scripts/tests -v
npm run build
npm run check:submission
# Select new report paths to preserve this evidence:
python3 scripts/audit-source.py --output .private/next-source-audit.json
```
