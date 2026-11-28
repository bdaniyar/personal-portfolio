# Personal portfolio

An original, three-language developer portfolio for KBTU’s Software Engineering TSIS #01. It will help recruiters assess Python backend work and give teachers and fellow students a clear view of the owner’s education, learning and interests.

**Current status:** The owner-reviewed Phase 00 baseline is merged. The owner-reviewed Phase 01 design is merged. Phase 02 implementation is underway. Teacher feedback remains pending.

## Planned website

- Home introduction, KBTU and high-school education, completed subjects or a learning portfolio, and technical skills.
- Selected projects, achievements, hobbies, extracurricular activities and future study or career plans.
- Professional contact links and a short privacy statement.
- English, Russian and Kazakh content with a language selector, accessible navigation and layouts for desktop, tablet and mobile.
- Light and dark themes and restrained motion as product enhancements.

## Proposed tools

The proposed frontend uses React, TypeScript, Vite and Tailwind CSS with bundled i18next and react-i18next locale resources. CSS handles short transitions and LocalStorage holds language and theme choices. Lucide React remains optional. Vitest, React Testing Library, Playwright and axe-core are planned for verification. Mermaid and PlantUML capture the design. The owner chose OpenAI Codex for the first generated version and engineering. Teacher confirmation of the separate platform indication is pending.

The planned release is a static build on an **InfinityFree free subdomain over HTTPS**. The public site will use approved facts and assets. Professional links provide contact, and the site plans to store only language and theme preferences. Raw evidence and owner-only information stay in local ignored storage.

## Documentation

| Topic | Documents |
| --- | --- |
| Scope and seven phases | [Project overview](docs/PROJECT_OVERVIEW.md), [roadmap](docs/ROADMAP.md) |
| Requirements and verification | [Requirements](docs/requirements/REQUIREMENTS.md), [user stories](docs/requirements/USER_STORIES.md), [traceability matrix](docs/requirements/TRACEABILITY_MATRIX.md), [test plan](docs/testing/TEST_PLAN.md) |
| Phase 01 design review | [Review packet](docs/phase-01/DESIGN_REVIEW_PACKET.md), [Task 03 coverage](docs/phase-01/ASSIGNMENT_COMPLIANCE.md), [Phase 01 summary](docs/phase-01/PHASE_01_SUMMARY.md) |
| Architecture and design | [Architecture](docs/design/ARCHITECTURE.md), [design system](docs/design/DESIGN_SYSTEM.md), [design traceability and ADRs](docs/design/DESIGN_TRACEABILITY.md) |
| Visuals and UML | [Desktop wireframe](docs/design/wireframes/desktop.svg), [mobile wireframe](docs/design/wireframes/mobile.svg), [desktop concept](docs/design/concepts/desktop.svg), [mobile concept](docs/design/concepts/mobile.svg), [sitemap](docs/diagrams/rendered/sitemap.svg), [sequence](docs/diagrams/rendered/sequence.svg), [components](docs/diagrams/rendered/components.svg) |
| Work and supervision | [Product backlog](docs/planning/PRODUCT_BACKLOG.md), [iteration plan](docs/planning/ITERATION_PLAN.md), [teacher checkpoints](docs/planning/TEACHER_CHECKPOINTS.md), [change log](docs/planning/CHANGE_LOG.md) |
| Content and privacy | [Content inventory](docs/content/CONTENT_INVENTORY.md), [asset inventory](docs/content/ASSET_INVENTORY.md), [owner checklist](docs/content/OWNER_INPUT_REQUIRED.md), [classification](docs/privacy/PRIVACY_CLASSIFICATION.md), [risk assessment](docs/privacy/ETHICAL_RISK_ASSESSMENT.md), [privacy statement](docs/privacy/PRIVACY_STATEMENT.md) |
| Evidence and instructions | [AI use register](docs/ai-evidence/AI_USE_REGISTER.md), [agentic review log](docs/ai-evidence/AGENTIC_REVIEW_LOG.md), [assignment compliance](docs/phase-00/ASSIGNMENT_COMPLIANCE.md), [Phase 00 summary](docs/phase-00/PHASE_00_SUMMARY.md), [repository instructions](AGENTS.md), [historical Bolt.new draft](docs/ai-evidence/prompts/PHASE_02_BOLT_INITIAL_DRAFT.md) |
