# TSIS #01 personal website

Boranov Daniyar’s professional portfolio for Python backend development and the KBTU Software Engineering assignment. The public content covers projects, education, selected coursework, skills, participation certificates, interests, plans and four approved professional contacts in kk, ru and en.

## Student

Confirmed submission metadata is in [submission.json](submission.json). Submission identifiers are excluded from the website. The owner authorized the existing repository rename, with Git history, PRs and the initial generation tag preserved.

## Links

- [Live portfolio](https://bdaniyar.freedev.app/)
- [Actual hosted verification](docs/phase-05/HOSTED_VERIFICATION.md)
- [Phase05 verification review PR#7](https://github.com/bdaniyar/tsis01-24B031718/pull/7)
- [Repository](https://github.com/bdaniyar/tsis01-24B031718)
- [Current Phase 05 integration and verified upload](docs/phase-05/INTEGRATION_AND_VERIFICATION.md)
- [Exact InfinityFree upload files](docs/phase-05/UPLOAD_CHECKLIST.md)
- [Phase 04.4 independent review](docs/phase-04-4/REVIEW_REPORT.md)
- [Phase 05 deployment handoff](docs/phase-04-4/DEPLOYMENT_HANDOFF.md)
- [Historical Phase 04.3 refactoring and regression](docs/phase-04-3/REFACTORING_REPORT.md)
- [Historical Phase 04.2 debugging](docs/phase-04-2/VERIFICATION_RESULTS.md)
- [Historical Phase 04.1 testing](docs/phase-04/VERIFICATION_RESULTS.md)
- [Current Phase 03.1 review and actual checks](docs/phase-03-1/VERIFICATION_RESULTS.md)
- [Historical Phase 03 checks](docs/phase-03/VERIFICATION_RESULTS.md)
- [Owner-approved content preview](docs/content/OWNER_REVIEW_DRAFT.md)
- [Sources and licenses](LICENSES.md)

## Scope

A static React and TypeScript portfolio with light/dark themes, accessible anchor navigation, language buttons, local translations and two browser preferences. The December 4 official template and checker markers are integrated. Phase 03.1 uses neutral blue styling, concise balanced cards and four owner-authorized contacts. Owner-supplied facts and contributions are populated. Phase 04.2 fixes and real owner EN/RU/KK publication approval are recorded; both interface defects remain verified fixed. Phase 04.3 aligns menu state, centralizes static lookups and scopes Tailwind source scanning without changing approved presentation. Production builds and reproduces locally. Phase 04.4 preserves a genuine independent read-only review, implements verified corrections and records delegated decisions. The owner approved the engineering results; PRs #4/#5 and the focused deployment corrections #6 are merged. Finalmain ee6488f is verified. The owner uploaded the five-file candidate to https://bdaniyar.freedev.app/ on December5,2026. All remote hashes match source; actual hosted checks pass14/14. Acceptance is20/23 PASS with3pending cases and17/19 PASS with2pending criteria. Human peer, missing devices/browsers, teacher supervision and final submission remain pending.

## How to run

Use Node 22.19+ and npm (Lighthouse’s minimum; actual tested Node 22.22.0).

```sh
npm --prefix frontend ci
npm run dev
```

Open http://127.0.0.1:5173/. This is the consolidated content review.

| Command | Behavior |
| --- | --- |
| npm run typecheck | Check TypeScript and test sources. |
| npm run build:review | Build local review files under frontend/dist-review/. |
| npm run preview:review | Serve the review at http://127.0.0.1:4173/. |
| npm run test:smoke -- --project=chrome | Run retained smoke flows in installed Chrome. |
| npm run test:teacher -- --project=chrome | Run official marker and 375px compatibility checks in Chrome. |
| npm run test:quality -- --project=chrome --project=webkit | Run all 45 current scenarios per selected engine; Chrome/WebKit pass with native platform keyboard shortcuts. |
| npm run test:quality | Attempt all three configured engines; Firefox could not launch in the recorded environment. |
| PORTFOLIO_TEST_TARGET=production npm run test:quality -- --project=chrome --project=webkit | Build and test actual root static production output on a test-managed server. |
| node scripts/measure-performance.mjs --output .private/next-performance | Measure three cold mobile runs against the identifiable static candidate on 4173; choose a new output path to retain older reports. |
| python3 scripts/audit-source.py --output .private/next-source-audit.json | Run the bounded public source/history/archive privacy scan; preserve historical report paths. |
| python3 -m unittest discover -s scripts/tests -v | Exercise real submission/privacy checkers in an isolated local clone; synthetic assets never enter the site. |
| node scripts/verify-hosted.mjs --url https://bdaniyar.freedev.app/ | Verify actual uploaded HTTPS files, UI, network/storage/privacy and sampled accessibility; raw output defaults private. Never substitutes localhost. |
| npm run check:submission | Validate schemas, IDs, evidence paths and phase status. |
| npm run build | Validate owner-approved content and final locale review, then promote static files to root src/. Incomplete approval blocks output. |

The configured Chrome project uses installed Chrome. Install the other engines with `cd frontend && npx playwright install firefox webkit`. The test runner starts its own static server and needs port 4173 free; stop a manually running preview first. Mobile widths use desktop emulation. [Actual commands and environment limits](docs/phase-04-4/REVIEW_REPORT.md) distinguish recorded failures from missing environments.

## Repository map

| Path | Purpose |
| --- | --- |
| frontend/ | Editable application, public assets, package lock and browser tests |
| src/ | Validated static upload files; deployed byte-for-byte at the live HTTPS site. |
| docs/01_requirements.md through docs/08_checkpoints.md | Official working sources |
| docs/requirements.csv, docs/tests.csv | Exact machine-readable schemas |
| docs/design/, docs/diagrams/ | Detailed design, editable UML, sitemap and wireframes |
| docs/evidence/ | Public-safe screenshots, redacted initial prompt and original source snapshot |
| ai/ | Ten genuine exchanges covering all six required activity categories and actual deployment verification |
| submission/ | Text hand-in drafts. Final PDFs and slides follow testing and deployment. |

The actual platform is OpenAI Codex. A shareable public project URL is unavailable and needs teacher clarification. The original source tag is `v0.1.0-initial-ai-generated`. The final `v1.0` tag is reserved for submission.

Use the [eight-task matrix](docs/phase-00/ASSIGNMENT_COMPLIANCE.md), [official update](docs/phase-03/COMPLIANCE_UPDATE.md), [roadmap](docs/ROADMAP.md) and [teacher checkpoints](docs/08_checkpoints.md) for outstanding work.
