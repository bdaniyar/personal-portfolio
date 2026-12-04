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
