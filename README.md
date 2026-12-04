# TSIS #01 personal website

Boranov Daniyar’s professional portfolio for Python backend development and the KBTU Software Engineering assignment. The public content covers projects, education, selected coursework, skills, participation certificates, interests, plans and GitHub contact in kk, ru and en.

## Student

Confirmed submission metadata is in [submission.json](submission.json). Submission identifiers are excluded from the website. The owner authorized the existing repository rename, with Git history, PRs and the initial generation tag preserved.

## Links

- [Repository](https://github.com/bdaniyar/tsis01-24B031718)
- [Current Phase 04.1 testing results and release blockers](docs/phase-04/VERIFICATION_RESULTS.md)
- [Current Phase 03.1 review and actual checks](docs/phase-03-1/VERIFICATION_RESULTS.md)
- [Historical Phase 03 checks](docs/phase-03/VERIFICATION_RESULTS.md)
- [Full content for one owner review](docs/content/OWNER_REVIEW_DRAFT.md)
- [Sources and licenses](LICENSES.md)

## Scope

A static React and TypeScript portfolio with light/dark themes, accessible anchor navigation, language buttons, local translations and two browser preferences. The December 4 official template and checker markers are integrated. Phase 03.1 uses neutral blue styling, concise balanced cards and four owner-authorized contacts. Owner-supplied facts and contributions are populated. Phase 04.1 local testing is recorded; two interface findings await Phase 04.2. Final translation approval, independent peer review, missing browser/device checks, production build, hosting and submission remain pending.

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
| npm run test:quality -- --project=chrome --project=webkit | Run all 34 current scenarios per selected engine. Known failures remain recorded. |
| npm run test:quality | Attempt all three configured engines; Firefox could not launch in the recorded environment. |
| node scripts/measure-performance.mjs | Run three cold mobile Lighthouse measurements against an already-running review server on 4173. |
| python3 scripts/audit-source.py | Run the bounded public source/history/archive privacy scan. |
| npm run check:submission | Validate schemas, IDs, evidence paths and phase status. |
| npm run build | Validate owner-approved content and final locale review, then promote static files to root src/. Incomplete approval blocks output. |

The configured Chrome project uses installed Chrome. Install the other engines with `cd frontend && npx playwright install firefox webkit`. The test runner starts its own static server and needs port 4173 free; stop a manually running preview first. Mobile widths use desktop emulation. [Actual commands and environment limits](docs/phase-04/VERIFICATION_RESULTS.md) distinguish recorded failures from missing environments.

## Repository map

| Path | Purpose |
| --- | --- |
| frontend/ | Editable application, public assets, package lock and browser tests |
| src/ | Final static upload layout. Production entry pending approval. |
| docs/01_requirements.md through docs/08_checkpoints.md | Official working sources |
| docs/requirements.csv, docs/tests.csv | Exact machine-readable schemas |
| docs/design/, docs/diagrams/ | Detailed design, editable UML, sitemap and wireframes |
| docs/evidence/ | Public-safe screenshots, redacted initial prompt and original source snapshot |
| ai/ | Recovered real exchanges and explicitly pending future exchange templates |
| submission/ | Text hand-in drafts. Final PDFs and slides follow testing and deployment. |

The actual platform is OpenAI Codex. A shareable public project URL is unavailable and needs teacher clarification. The original source tag is `v0.1.0-initial-ai-generated`. The final `v1.0` tag is reserved for submission.

Use the [eight-task matrix](docs/phase-00/ASSIGNMENT_COMPLIANCE.md), [official update](docs/phase-03/COMPLIANCE_UPDATE.md), [roadmap](docs/ROADMAP.md) and [teacher checkpoints](docs/08_checkpoints.md) for outstanding work.
