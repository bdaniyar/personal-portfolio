# TSIS #01 personal website

Boranov Daniyar’s professional portfolio for Python backend development and the KBTU Software Engineering assignment. The public content covers projects, education, selected coursework, skills, participation certificates, interests, plans and GitHub contact in kk, ru and en.

## Student

Confirmed submission metadata is in [submission.json](submission.json). Submission identifiers are excluded from the website. The owner authorized the existing repository rename, with Git history, PRs and the initial generation tag preserved.

## Links

- [Repository](https://github.com/bdaniyar/tsis01-24B031718)
- [Current Phase 03.1 review and actual checks](docs/phase-03-1/VERIFICATION_RESULTS.md)
- [Historical Phase 03 checks](docs/phase-03/VERIFICATION_RESULTS.md)
- [Full content for one owner review](docs/content/OWNER_REVIEW_DRAFT.md)
- [Sources and licenses](LICENSES.md)

## Scope

A static React and TypeScript portfolio with light/dark themes, accessible anchor navigation, language buttons, local translations and two browser preferences. The December 4 official template and checker markers are integrated. Phase 03.1 uses neutral blue styling, concise balanced cards and four owner-authorized contacts. Owner-supplied facts and contributions are populated. Final translation review, comprehensive testing, peer review, hosting and submission remain pending.

## How to run

Use Node 22.12+ and npm.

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
| PLAYWRIGHT_CHANNEL=chrome npm run test:smoke | Run retained Phase 02 flows, adapted to real language buttons and content. |
| PLAYWRIGHT_CHANNEL=chrome npm run test:teacher | Run the new official marker and 375px compatibility suite. |
| cd frontend && PLAYWRIGHT_CHANNEL=chrome npx playwright test | Run all 17 retained and refinement scenarios. |
| npm run check:submission | Validate schemas, IDs, evidence paths and phase status. |
| npm run build | Validate owner-approved content and final locale review, then promote static files to root src/. Incomplete approval blocks output. |

Playwright can use installed Chrome as above, or its Chromium installed through `cd frontend && npx playwright install chromium`.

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
