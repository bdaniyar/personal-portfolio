# December 4 course update

The four-page Submission Guide defines the current repository structure, exact schemas, automated browser selectors and final hand-in format. The 54-page Lesson 14 PDF continues to define T1–T8. Every non-empty template file in the supplied ZIP was read before adaptation. The published instructions are a course change, and the five personal supervision checkpoints remain pending.

| Change | Design and requirement response | Evidence |
| --- | --- | --- |
| Real language buttons and HTML language values | FR-11 now uses visible KK/RU/EN buttons with aria-pressed, preserving document metadata, section and focus. This supersedes the Phase 01 select choice. | frontend/src/components/SiteHeader.tsx |
| Mobile trigger and eight content markers | Existing sections receive meaningful markers, and the actual compact disclosure has data-testid="menu". FR-02 and NFR-01 remain the navigation and layout baseline. | frontend/tests/teacher.spec.ts |
| Deployable files under root src/ | Editable code moved with git mv to frontend/. Review output remains frontend/dist-review/. The root release command validates and promotes static output into src/. | scripts/build-release.mjs |
| No stale release | A release attempt invalidates the previous root output before checks. If checks fail, src/ has only a pending marker and no entry file. Production output will be committed after approval. | Root build-gate verification |
| Exact CSV and metadata schemas | Existing IDs are exported. Unexecuted test rows stay in the plan. submission.json records verified owner metadata. | docs/requirements.csv and docs/tests.csv |
| Submission and AI sources | Official Markdown and exchange paths are present. Untouched raw transcripts remain private, and public redacted copies say so. Separate future exchanges remain unexecuted templates. | ai/ and docs/evidence/ |
| Repository naming | Existing public repository renamed in place. PRs, Git history and the initial generation tag are retained. | GitHub and local origin |
| Deadline and release reference | Use the updated guide deadline of December 6 at 23:59 UTC+5. Reserve v1.0 and obtain its full SHA after tagging for the form. | Final hand-in in Phases 05–06 |

The current HTML stays English initially and updates in the browser. Node is needed for development and build only. No runtime route rewrite or backend is required. The planned application has no forms or accounts. Clarification of form applicability and a shareable Codex platform reference remains a teacher question.

## Phase 03 completion boundary

The local content preview can include owner-authorized draft copy. The production gate still requires explicit final translation review. The source code contains the complete portfolio while the deployable root src/ stays empty until the production gate passes. Final PDFs, slides, hosted evidence, reflection, v1.0 and form submission remain scheduled for later phases.

## Official path checklist

| Required path or format | Phase 03 state |
| --- | --- |
| README.md, AGENTS.md, LICENSES.md | Present and updated for the official layout and actual tools/assets |
| submission.json | Exact 11 keys and types; confirmed owner metadata; real repo URL; site URL and public Codex reference truthfully pending |
| frontend/ | Editable application, package lock, local public assets, config and browser tests |
| src/ | Tracked directory reserved for validated deployable files. No index while final locale review is pending; review files never promoted |
| docs/01_requirements.md … docs/08_checkpoints.md | All eight exact working filenames present. Unfinished tests, review, hosting, reflection and checkpoints say pending |
| docs/requirements.csv | Exact six-column header; 14 FR, 12 NFR, 14 US, 19 AC; all parents valid; two iterations |
| docs/tests.csv | Exact ten-column header; only an actual PASS record for local TC-10 / T-13. No NOT_RUN rows or fabricated final coverage |
| docs/diagrams/ | Editable sitemap/UML and desktop/mobile SVGs; historical sources retained |
| docs/evidence/ | Redacted initial prompt, original tagged source snapshot, initial captures and fresh Phase 03 captures with checksums |
| ai/exchange-01.md … exchange-06.md | Exact metadata/sections. Real planning and implementation recovered; four later activity templates explicitly pending. Extra design and Phase 03 exchanges use exchange-07/08 |
| submission/02_Source.txt, submission/04_Demo.txt | Actual repository reference and exact demo field names. Deployment and Codex URL limits disclosed |
| submission/01_Report.pdf, 03_AI_Evidence.pdf, 05_presentation.pptx | Intentionally pending until Phases 04–06 evidence exists; no dummy binaries |
| v0.1.0-initial-ai-generated | Preserved, including its original commit and history |
| v1.0, deployment, final form | Reserved, not performed in this phase |

```text
frontend/          editable React/TypeScript application and tests
src/               validated static upload only; production entry pending
scripts/           root build promotion and official-source validation
docs/01…08_*.md    official working reports
docs/*.csv         official machine-readable requirements and executed tests
docs/diagrams/     diagram sources, renders and wireframes
docs/evidence/     reviewed public-safe evidence
ai/                genuine recovered exchanges and pending future templates
submission/        required text drafts; final binary hand-in remains pending
```

[Actual checks, screenshots and limits](VERIFICATION_RESULTS.md) · [Consolidated content](../content/OWNER_REVIEW_DRAFT.md).
