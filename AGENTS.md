# Repository instructions

## Scope and phases

This is an individual KBTU assignment and a professional Python backend portfolio. Read the [scope](docs/PROJECT_OVERVIEW.md), [roadmap](docs/ROADMAP.md), [requirements](docs/requirements/REQUIREMENTS.md), [backlog](docs/planning/PRODUCT_BACKLOG.md), [test plan](docs/testing/TEST_PLAN.md), [assignment compliance](docs/phase-00/ASSIGNMENT_COMPLIANCE.md) and relevant content and privacy documents before changing a feature or baseline.

Phase 00 covers requirements, planning and privacy. Phase 01 covers design and UML. Phase 02 covers frontend implementation. Phase 03 covers localization and polish. Phase 04 covers testing, security and agentic review. Phase 05 covers deployment and hosted verification. Phase 06 covers documentation and submission. Work only within the requested phase. Before frontend work, read the [design review packet](docs/phase-01/DESIGN_REVIEW_PACKET.md), [architecture](docs/design/ARCHITECTURE.md), [content model](docs/design/CONTENT_MODEL.md) and [design traceability matrix](docs/design/DESIGN_TRACEABILITY.md). Record real teacher feedback in the [checkpoint register](docs/planning/TEACHER_CHECKPOINTS.md) and resulting changes in the [change log](docs/planning/CHANGE_LOG.md).

## Architecture and conventions

- Plan for a static HTTPS site on a free InfinityFree subdomain. Keep content separate from presentation. Backend services, databases, SSR, authentication, registration, processing forms, analytics and paid infrastructure are out of scope.
- Use the implemented React, TypeScript, Vite, Tailwind CSS, i18next and react-i18next foundation. CSS and native controls handle motion and icons. Use LocalStorage only for approved non-sensitive preferences. Use Mermaid for editable UML, OpenAI Codex for the initial prototype and engineering, and GitHub for source history. The owner approved the switch from Bolt.new. Teacher confirmation of the platform indication is pending.
- Use descriptive names, typed props and data, focused components, semantic HTML and consistent formatting. Reuse existing components where practical. Record versions, commands and license information once the code exists. Follow the [README commands](README.md) for type checking, smoke tests and local builds. Run the release gate against approved data only.
- Aim for WCAG 2.2 AA. Provide meaningful landmarks and headings, keyboard operation, visible focus, contrast, descriptive links and appropriate image alternatives. Honor reduced motion and test at 320 CSS pixels.
- Use locale codes `en`, `ru` and `kk`, UTF-8, matching translation keys and an updated HTML `lang`. Localize labels, errors, titles and available metadata. Keep the visitor in the same page or section when switching. Confirm meaning and glyphs with owner or language reviewers.

## Testing, privacy and evidence

- Follow the [traceability matrix](docs/requirements/TRACEABILITY_MATRIX.md). Use Vitest, React Testing Library, Playwright and axe-core where suitable, plus manual keyboard, device, language and hosted checks. Include at least one other person in manual testing. Record actual output, defects, fixes and retests. Keep unexecuted tests as `NOT_RUN`.
- Publish only verified, owner-approved content. Secure permission for any information about others. Keep grades, student IDs, addresses, phone numbers, private documents, credentials and unapproved contact details out of Git, generated assets, shared prompts and the site. Exclude confidential recruitment material. Check staged files, asset metadata, destination links and releases. Use a public GitHub identity and an approved public or noreply commit email when publishing.
- Preserve exact prompts and complete responses for real exchanges as described in the [AI use register](docs/ai-evidence/AI_USE_REGISTER.md). Save the initial generation prompt and first usable output separately. Protect raw evidence, confirm findings independently and record the owner’s own evaluations. Fabricated claims, approvals, test results and AI records are prohibited.
- Inspect Git status first. Preserve existing unrelated changes and licenses. Use a phase branch, stage only relevant files, make meaningful commits and open a review PR against `main` when asked. Approval and merge are owner decisions.

## Acceptance

Complete the requested phase deliverables and verify them against their criteria. A release needs all approved required content in three languages, keyboard and responsive usability, a successful static build, working HTTPS and assets, executed and traceable tests, actual review evidence and the required submission files. Keep optional features clearly identified. Record unresolved items and current evidence without inferring approval or success.

## December 4 official template

Editable application code and its npm lockfile now live under frontend/. Root npm scripts forward development, typecheck and browser commands. Root src/ is reserved for validated static upload files. Use npm run build for production promotion. The official schemas and browser markers are documented in [the update](docs/phase-03/COMPLIANCE_UPDATE.md). Keep submission identifiers only in required metadata and repository references. Preserve the original generation tag and historical AI records.
