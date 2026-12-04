# Personal portfolio

An original, three-language developer portfolio for KBTU’s Software Engineering TSIS #01. It will help recruiters assess Python backend work and give teachers and fellow students a clear view of the owner’s education, learning and interests.

**Current status:** The Phase 00 requirements and Phase 01 design are merged. Phase 02 provides a working local review build. Approved public content, complete translation review and product acceptance are pending.

## Run locally

Use Node.js 20.19 or newer in the 20.x line, or 22.12 and newer. Use npm and the committed lockfile.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/`. This local preview uses clearly labeled neutral content. To verify the static review files, run the following commands and open `http://127.0.0.1:4173/`.

```sh
npm run build:review
npm run preview:review
```

| Command | Result |
| --- | --- |
| `npm run typecheck` | Type-check the app, Vite configuration and smoke tests. |
| `npm run test:smoke` | Build and test the static review over local HTTP. Install bundled Chromium with `npx playwright install chromium`, or run with `PLAYWRIGHT_CHANNEL=chrome` if Chrome is installed. |
| `npm run dev -- --mode content` | Inspect approved content as it is added, without the neutral fixtures. |
| `npm run build` | Check approval, required content, translations, links and public assets, then build `dist/` if all checks pass. It currently exits with the missing-content report. |

The review files in `dist-review/` are ignored and intended for local use. The future production deployment will use the contents of `dist/` on an InfinityFree free subdomain over HTTPS. [Owner content editing guide](docs/implementation/CONTENT_EDITING_GUIDE.md)

## Implementation and evidence

The prototype uses React 19.3.1, TypeScript 5.9.3, Vite 8.4.0, Tailwind CSS 4.3.5, i18next 27.2.10 and react-i18next 18.0.3. Playwright 1.65.1 runs browser smoke checks. One page contains the ten stable section anchors from the design. It supports keyboard navigation, localized EN/RU/KK content and metadata, and two themes. Browser storage can hold only language and theme preferences.

The owner chose OpenAI Codex for the first generated version and engineering. Teacher confirmation of the separate platform indication is pending. The tag `v0.1.0-initial-ai-generated` identifies the first usable version. Raw AI materials and prototype screenshots stay local. [Generation review](docs/implementation/INITIAL_GENERATION_REVIEW.md) · [Verification](docs/phase-02/VERIFICATION_RESULTS.md)

## Documentation

| Topic | Documents |
| --- | --- |
| Scope and seven phases | [Project overview](docs/PROJECT_OVERVIEW.md), [roadmap](docs/ROADMAP.md) |
| Requirements and verification | [Requirements](docs/requirements/REQUIREMENTS.md), [user stories](docs/requirements/USER_STORIES.md), [traceability matrix](docs/requirements/TRACEABILITY_MATRIX.md), [test plan](docs/testing/TEST_PLAN.md) |
| Phase 01 design review | [Review packet](docs/phase-01/DESIGN_REVIEW_PACKET.md), [Task 03 coverage](docs/phase-01/ASSIGNMENT_COMPLIANCE.md), [Phase 01 summary](docs/phase-01/PHASE_01_SUMMARY.md) |
| Architecture and design | [Architecture](docs/design/ARCHITECTURE.md), [design system](docs/design/DESIGN_SYSTEM.md), [design traceability and ADRs](docs/design/DESIGN_TRACEABILITY.md) |
| Visuals and UML | [Desktop wireframe](docs/design/wireframes/desktop.svg), [mobile wireframe](docs/design/wireframes/mobile.svg), [desktop concept](docs/design/concepts/desktop.svg), [mobile concept](docs/design/concepts/mobile.svg), [sitemap](docs/diagrams/rendered/sitemap.svg), [sequence](docs/diagrams/rendered/sequence.svg), [components](docs/diagrams/rendered/components.svg) |
| Phase 02 prototype review | [Review packet](docs/phase-02/PROTOTYPE_REVIEW_PACKET.md), [implementation](docs/implementation/IMPLEMENTATION_OVERVIEW.md), [component map](docs/implementation/COMPONENT_MAP.md), [limitations](docs/implementation/KNOWN_LIMITATIONS.md), [Phase 02 summary](docs/phase-02/PHASE_02_SUMMARY.md) |
| Work and supervision | [Product backlog](docs/planning/PRODUCT_BACKLOG.md), [iteration plan](docs/planning/ITERATION_PLAN.md), [teacher checkpoints](docs/planning/TEACHER_CHECKPOINTS.md), [change log](docs/planning/CHANGE_LOG.md) |
| Content and privacy | [Content inventory](docs/content/CONTENT_INVENTORY.md), [asset inventory](docs/content/ASSET_INVENTORY.md), [owner checklist](docs/content/OWNER_INPUT_REQUIRED.md), [classification](docs/privacy/PRIVACY_CLASSIFICATION.md), [risk assessment](docs/privacy/ETHICAL_RISK_ASSESSMENT.md), [privacy statement](docs/privacy/PRIVACY_STATEMENT.md) |
| Evidence and instructions | [AI use register](docs/ai-evidence/AI_USE_REGISTER.md), [agentic review log](docs/ai-evidence/AGENTIC_REVIEW_LOG.md), [assignment compliance](docs/phase-00/ASSIGNMENT_COMPLIANCE.md), [Phase 00 summary](docs/phase-00/PHASE_00_SUMMARY.md), [repository instructions](AGENTS.md), [historical Bolt.new draft](docs/ai-evidence/prompts/PHASE_02_BOLT_INITIAL_DRAFT.md) |
