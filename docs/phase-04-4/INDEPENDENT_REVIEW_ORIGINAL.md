Independent review of HEAD `893e551a6db3752a15ff41a4165bdbc5c568672a`, with application baseline `9d7af98`. Git status was clean before and after review. Application and script files match the stated application baseline; README has subsequent documentation updates.

I found **one reproduced defect affecting current visitors**, several confirmed gaps affecting supported future content, and documentation improvements. I made no file changes, installed nothing, ran no build or test runner, and contacted no external service.

### IR-044-01 — Expanded compact navigation obscures keyboard focus

**Classification:** Confirmed current defect.
**Severity / priority:** Medium / P1: fix before release.
**Location:** `frontend/src/components/SiteHeader.tsx:32`, `:103`; `frontend/src/styles/site.css:82`.
**Requirements:** FR-02, NFR-02, AC-14.

The menu closes on Escape, an outside pointer action, navigation activation and rendered-mode changes. It does not close when keyboard focus leaves it.

**Actual reproduction:** I served the existing production `src/` through an ephemeral localhost server without rebuilding, then used installed Chrome through Playwright at 375 × 900:

1. Focus the Menu button and press Space.
2. Press Tab ten times to reach its final Privacy link.
3. Press Tab again.

The focused element becomes the Hero’s **View projects** anchor, while the menu remains expanded. Recorded bounds were:

- Focused anchor: x `18.75–356.25`, y `363.33–410.33`.
- Menu panel: x `18.75–356.25`, y `76.80–531.58`.
- `elementFromPoint()` at the focused anchor’s center returned the menu’s Achievements link.

The focused control is completely behind the overlay. This is inconsistent with the project’s visible-focus target and is relevant to WCAG 2.2 AA focus-not-obscured behavior.

**Improvement:** Close the disclosure when focus leaves its intended scope, without moving focus or trapping Tab. A disclosure-local boundary provides more predictable dismissal; a header-wide boundary would allow movement among header controls while retaining the panel.

**Verification:** Traverse beyond the last menu link using native Tab, and leave backwards using Shift+Tab. Verify that focus remains on the next intended control, the panel closes, Escape still restores trigger focus, and internal movement does not close it. Cover Chrome and the established native WebKit keyboard path.

**Trade-off:** A small focus-boundary handler adds lifecycle behavior, but no dependency or modal machinery is needed. The existing tests in `frontend/tests/debugging.spec.ts:63` exercise internal traversal and activation, stopping before this boundary.

### IR-044-02 — A valid completed learning record silently disappears

**Classification:** Confirmed supported-data defect; absent from current approved records.
**Severity / priority:** Medium / P2.
**Location:** `frontend/src/sections/BackgroundSections.tsx:33`; `frontend/src/content/model.ts:60`; `frontend/src/content/validation.ts:104`.
**Requirements:** FR-04, NFR-07; content-model contract.

`LearningEntry.status` explicitly permits `completed`, but `Learning()` renders only `learning-area` and `current`.

**Evidence:** In a read-only, in-memory probe, changing the first existing learning record’s status to `completed` still produced `validateContent(..., true) === []`. That record cannot match either renderer group and disappears. Current production records contain no `completed` entry, so the six current entries are unaffected.

**Improvement:** Support all permitted statuses, with a localized completed group shown only when populated. Alternatively, deliberately narrow the public model and editing contract if completed entries are no longer supported; silently discarding accepted data is the problematic behavior.

**Verification:** Use an isolated content fixture with one entry of each status. Confirm each appears once, with accurate status labels and no empty groups. Preserve the current six-entry output.

**Trade-off:** Supporting the existing contract needs a small grouping change and translations. Narrowing it reduces capability and would require an explicit documentation decision.

### IR-044-03 — Submission validation cannot read approved raster assets

**Classification:** Confirmed conditional validation defect; current public directory contains text assets only.
**Severity / priority:** Medium / P2.
**Location:** `scripts/validate-submission.py:87`; related contract `docs/implementation/CONTENT_EDITING_GUIDE.md:6`.
**Requirements:** NFR-05, NFR-07; approved-media workflow.

The validator applies `read_text(encoding="utf-8")` to every file under `frontend/src/` and `frontend/public/`. The documented workflow permits PNG, JPEG, WebP and AVIF assets under `frontend/public/media/`.

A standard PNG begins with byte `0x89`, which is invalid at the start of UTF-8 text. An approved PNG therefore causes an uncaught `UnicodeDecodeError` before the checker can complete.

**Evidence:** Applying the same UTF-8 operation to an existing repository PNG reproduced `UnicodeDecodeError`, byte `0x89`, offset `0`. No asset was copied into `frontend/public/`.

**Improvement:** Separate textual identifier checks from binary asset checks. Scan appropriate raw byte representations for identifiers where useful, and handle supported image metadata/content through the asset-review workflow. Do not merely decode with `errors="ignore"` and present that as a complete privacy inspection.

**Verification:** Exercise the checker with a valid image fixture, a text file containing a prohibited submission identifier, and an image fixture requiring metadata review. It should accept supported binary input and retain clear privacy failures.

**Trade-off:** Binary media needs a different inspection path. Text decoding alone cannot establish that an image is publication-safe.

### IR-044-04 — Declared portrait and project-media references never render

**Classification:** Confirmed dormant capability gap; no current image is missing.
**Severity / priority:** Low / P2 if preserving the documented media contract; otherwise explicitly defer.
**Location:** `frontend/src/sections/ProfessionalSections.tsx:15`, `:45`; `frontend/src/components/PortfolioUi.tsx:44`; `frontend/src/content/model.ts:22`, `:34`.
**Requirements:** FR-14, NFR-07; `docs/design/CONTENT_MODEL.md:28`.

The model and validator support `Profile.portraitId` and `Project.mediaId`. `MediaFrame` implements a failure fallback, but no section imports or renders it. Adding an approved, valid media reference therefore passes validation and produces no image.

**Improvement:** If these remain supported fields, resolve their assets and render `MediaFrame` conditionally. Keep the present text-only presentation when references are absent. If images are deliberately deferred, document that limitation rather than describing the component as an exercised feature.

**Verification:** An isolated fixture should show an approved image with the proper informative or decorative alternative. Aborting its request should remove the image while retaining the title, description and links.

**Trade-off:** Integrating dormant optional imagery expands rendering coverage. It need not add images or change the currently approved appearance. The existing favicon-failure case at `frontend/tests/acceptance.spec.ts:245` does **not** execute `MediaFrame.onError`.

### IR-044-05 — Invalid calendar dates can display as different dates

**Classification:** Confirmed conditional correctness defect; current education dates are years only.
**Severity / priority:** Low / P3.
**Location:** `frontend/src/components/PortfolioUi.tsx:63`; `frontend/src/content/validation.ts:14`.
**Requirements:** Verified-date content contract, NFR-07.

`VerifiedDate` checks date syntax and whether `Date` is NaN. JavaScript normalizes some impossible dates instead of rejecting them.

**Evidence:** The same construction used by the component turns `2026-02-31T00:00:00Z` into `2026-03-03T00:00:00.000Z`. The component would show a March date while retaining `dateTime="2026-02-31"`. Content validation does not check dates.

**Improvement:** Use a shared strict year/full-date check, including a round-trip calendar comparison, and reject invalid dates at the content gate. Keep the existing explicit UTC formatting for valid dates.

**Verification:** Include valid leap day, invalid leap day, April 31, invalid month, valid year-only input and normal full dates.

**Trade-off:** A small shared validator is sufficient; a date library would be unnecessary for this limited contract.

### IR-044-06 — Current editing and limitation documents contradict the candidate

**Classification:** Confirmed documentation issue.
**Severity / priority:** Low / P3.
**Location:** `docs/implementation/CONTENT_EDITING_GUIDE.md:7`; `docs/implementation/KNOWN_LIMITATIONS.md:3`; `docs/design/DESIGN_TRACEABILITY.md:3`.
**Requirements:** NFR-07, academic evidence clarity.

Examples:

- The editing guide says GitHub is the current contact and OqyAI uses a public demo; the application has four authorized contacts and links OqyAI to its repository.
- Known limitations says final owner review is pending and root `src/` lacks an entry point; the approval receipt and current production output establish otherwise.
- Design traceability states the other 22 tests remain NOT_RUN, despite the current matrix and test plan recording later executions.

**Improvement:** Update documents intended as current guidance, or clearly label retained snapshots as historical and point to the authoritative current record. Preserve immutable historical evidence and original observations.

**Verification:** Compare the current guidance with public data, the publication receipt, latest verification report and actual output layout.

**Trade-off:** Updating every historical document would create unnecessary churn. A clear snapshot label and current-reference link is often enough.

### IR-044-07 — Optional “use system theme” recovery

**Classification:** Optional enhancement, not a defect or release blocker.
**Priority:** P3 / future consideration.
**Location:** `frontend/src/app/App.tsx:19`, `:101`; `frontend/src/lib/preferences.ts:13`.

Once a visitor selects a theme, there is no interface action to resume following the operating-system preference. Clearing site storage achieves it, but ordinary visitors may not know that.

**Option:** Provide a localized “Use system theme” action if owner feedback establishes a need. It would remove only `portfolio.theme` and clear the in-memory override.

**Verification:** Following reset, system changes should affect the page again; locale storage should remain intact; denied storage should leave the current visit usable.

**Trade-off:** This adds interface and translation work beyond FR-13. The narrow header is already crowded, so adding another header control would be undesirable. Deferring this enhancement is reasonable.

### Security, build and test assessment

The inspected implementation has useful boundaries: local bundled translations, React text rendering, no raw HTML injection, guarded preference access, two preference keys, runtime destination checks, release approval checks and public-asset registration. I found no demonstrated exploitable security defect in these paths. This is not a fresh dependency-vulnerability audit or proof that every repository byte is safe.

The root release script deliberately invalidates prior output before building, consistent with the documented policy. Review/public aliases and review metadata are separated. No backend, authentication, form processing or analytics was found.

The existing browser suite covers meaningful flows, including fragment navigation, localized metadata, denied storage, theme behavior and menu-mode changes. Its principal uncovered current interaction is IR-044-01. Supported-data fixtures would address the conditional gaps above. Passing existing runs does not establish coverage of those cases.

I ran the inspected **read-only** submission checker. It passed: 59 baseline IDs, 30 executed acceptance records, 186 keys per locale and current documentation links. This does not prove the recorded tests were executed correctly or that final release requirements are complete.

### Evidence and release boundaries

Inspected material included AGENTS.md, application modules and locale catalogs, all browser test sources, build/validation/audit/performance scripts, README/LICENSES, requirements and traceability, official-schema documentation, privacy/publication records, existing review registers and the Phase 04.3 report.

I did not inspect the original assignment PDFs or template ZIP directly; conclusions about their requirements rely on the repository’s extracted compliance/schema documentation. I did not rerun the full browser suite, axe, Lighthouse, dependency audit, clean install or production build.

The single new browser reproduction used existing local production files and Chrome only. No Firefox, native Safari, Edge, physical-device, independent-participant or hosted-HTTPS result is claimed. LinkedIn’s previously recorded restriction was not rechecked.

Peer testing, missing browser/device environments, teacher checkpoints/platform clarification, deployment verification and final submission remain separate outstanding work. Review suggestions require independent verification and real owner decisions; this review assigns no accepted, corrected or rejected decisions.
