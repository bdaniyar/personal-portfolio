---
id: 1
date: 2026-11-28
tool: OpenAI Codex
model: gpt-6.2-sol
stage: planning
---
## Prompt summary

Actual planning exchange recovered from private prompt and visible response files.

## Exact prompt

PUBLIC REDACTED COPY. Local paths, submission identifiers and restricted project references are replaced where present. The unchanged private prompt has SHA-256 `b65b9f7dd5cc19057251f5b78e71af0b01a57a5997af507ecdc170ad4d416400`. Confirm the private original handoff with the teacher.

# Phase 00 — Requirements, Planning & Privacy

## 1. Project context

You are working in my GitHub repository `personal-portfolio`.

The project is an individual university assignment for the Software Engineering course at Kazakh-British Technical University (KBTU):

**TSIS #01 — Vibe-Coded Personal Website**

Deadline: December 6, 2026, 23:59:59.

The objective is to develop, test, document, and deploy an original multilingual personal developer portfolio through a traceable AI-assisted software engineering workflow.

The website should also be suitable for real-world professional use when applying for Python Backend Developer internships and junior positions.

Read the attached assignment PDF completely, if available. Treat it as the primary source of academic requirements. If any assignment requirement conflicts with this prompt, identify the conflict and prioritize the assignment.

## 2. Development roadmap

The project will be implemented in seven phases:

- Phase 00 — Requirements, Planning & Privacy
- Phase 01 — Architecture, UI/UX Design & UML
- Phase 02 — Frontend Implementation
- Phase 03 — Localization & UI Polish
- Phase 04 — Testing, Security & Agentic Review
- Phase 05 — Deployment & Production Verification
- Phase 06 — Final Documentation & Submission

Implement **Phase 00 only**.

Do not generate the frontend, install frontend dependencies, create mock implementation code, or begin Phase 01.

## 3. Project scope

Build a professional, modern, responsive personal portfolio for a university student and Python backend developer.

The planned website must include:

- Home and personal introduction.
- Education at KBTU.
- University major and previous high school.
- Completed university subjects or selected learning portfolio.
- Technical skills.
- Selected software engineering projects.
- Achievements.
- Hobbies and personal interests.
- Extracurricular activities and hackathons.
- Future study and career plans.
- Professional contact links.
- Short privacy statement.
- Accessible navigation.
- Complete multilingual support.

The website must support:

- English (en).
- Russian (ru).
- Kazakh (kk).

All essential content, navigation labels, buttons, accessible labels, relevant error messages, document titles, and page metadata must be localized.

The website should work correctly on desktop, tablet, and mobile devices.

## 4. Planned technology stack

Use the following stack as the proposed technical baseline:

- React
- TypeScript
- Vite
- Tailwind CSS
- i18next
- react-i18next
- Framer Motion or its maintained equivalent
- Lucide React
- LocalStorage for non-sensitive preferences
- Vitest
- React Testing Library
- Playwright
- axe-core
- Mermaid
- GitHub
- Bolt.new for the initial vibe-coded website generation
- OpenAI Codex for engineering, implementation support, testing, and agentic review
- InfinityFree for production hosting

The final website must be deployable as static build files on InfinityFree using a free subdomain and HTTPS.

Do not introduce:

- Backend services.
- Databases.
- Authentication.
- Registration.
- Server-side rendering.
- Paid hosting or domains.
- Paid vibe-coding subscriptions.
- External analytics or tracking.
- Unnecessary third-party services.
- Contact forms requiring server-side processing.

Professional contact links are sufficient.

Keep the architecture simple and appropriate for a personal portfolio.

The stack is a proposed baseline, not a requirement to install every listed dependency. Evaluate actual dependency necessity in later phases.

## 5. Design direction

The intended visual identity is a premium, minimalist, professional developer portfolio.

Planned features:

- Modern typography.
- Clean visual hierarchy.
- Responsive layouts.
- Light and dark themes.
- Smooth but restrained animations.
- Bento-style project and skill cards.
- Education and career timeline.
- Language selector.
- Accessible navigation.
- Professional GitHub and contact links.
- Reduced-motion support.

Avoid generic AI-generated landing page aesthetics, excessive gradients, unnecessary animations, and visual clutter.

Detailed wireframes and UI decisions belong to Phase 01.

## 6. Personal information and project content

Known information:

- University: Kazakh-British Technical University.
- Location: Almaty, Kazakhstan.
- Career direction: Python Backend Development.
- GitHub username: `bdaniyar`.
- Technical interests: Python, FastAPI, PostgreSQL, SQLAlchemy, Redis, Celery, Docker, backend architecture, and AI integration.

Candidate projects:

### Hotel Booking API

A production-oriented hotel booking backend API using technologies including:

- FastAPI.
- PostgreSQL.
- SQLAlchemy.
- Redis.
- Celery.
- Docker.
- Automated testing.

Repository: https://github.com/bdaniyar/hotel-booking-api

### Pythoria

An interactive educational project focused on Python, backend development, and AI learning.

Candidate repository: https://github.com/bdaniyar/interview-trainer

### OqyAI

An adaptive educational platform developed for Órleu Hack 2026.

Relevant features include:

- Adaptive learning.
- Offline-first functionality.
- Multilingual educational content.
- AI integration.
- Backend and frontend collaboration.

### [REDACTED_RECRUITMENT_PROJECT]

A backend engineering project involving:

- Background job processing.
- PostgreSQL.
- Worker concurrency.
- Retry mechanisms.
- Reliability and transaction handling.

Candidate repository: [REDACTED_RESTRICTED_REPOSITORY]

This project may contain recruitment-related material. Do not publish it or link to it until the owner explicitly confirms that publication is permitted.

### StudyHub

A candidate student productivity project with backend and AI integration features.

Do not invent repository URLs or claim that unfinished projects are completed.

IMPORTANT:

The information above is preliminary project context, not automatic authorization to publish every detail.

Verify publicly available repository information where appropriate and distinguish verified facts from owner-provided information.

Do not fabricate:

- Previous school name.
- Exact university major.
- Graduation dates.
- Employment history.
- Certificates.
- Awards.
- Hackathon rankings.
- Project statistics.
- Professional experience.
- Project completion status.
- Personal hobbies.
- LinkedIn URL.
- Email address.
- Personal photographs.

Create a separate owner-information checklist for all missing details.

Never publish grades, GPA, student identifiers, phone numbers, private documents, home addresses, credentials, personal email addresses without approval, or confidential recruitment materials.

Do not publish information about other people without appropriate permission.

## 7. Functional requirements

Prepare at least **12 functional requirements** with stable identifiers:

`FR-01`, `FR-02`, etc.

Cover all mandatory assignment functionality.

Suggested areas:

- Personal introduction.
- Navigation.
- Education.
- Learning portfolio.
- Technical skills.
- Projects.
- Achievements and extracurricular activities.
- Hobbies and future plans.
- Professional contact links and privacy statement.
- Language switching.
- Language preference persistence.
- Theme switching.

Each functional requirement must include:

- Requirement ID.
- Title.
- Description.
- Rationale.
- Priority.
- Acceptance conditions.
- Assignment reference.

Requirements must be specific, realistic, and testable.

Separate mandatory assignment requirements from optional product enhancements.

## 8. Non-functional requirements

Prepare at least **10 non-functional requirements** with stable identifiers:

`NFR-01`, `NFR-02`, etc.

Cover:

- Responsiveness.
- Accessibility.
- Usability.
- Performance.
- Security.
- Privacy.
- Maintainability.
- Browser compatibility.
- Localization quality.
- Deployment reliability.

Use measurable acceptance criteria where practical.

Suggested targets:

- Mobile layouts starting at 320 CSS pixels.
- No unintended horizontal overflow.
- Keyboard-accessible navigation.
- Visible focus indicators.
- WCAG 2.2 AA as the accessibility target.
- Appropriate color contrast.
- Correct HTML language attribute.
- UTF-8 encoding.
- No missing essential translations.
- Reduced-motion support.
- No exposed secrets.
- HTTPS deployment.
- No broken essential links.
- Successful static production build.
- Compatibility with current major desktop and mobile browsers.

Clearly distinguish proposed quality targets from mandatory assignment requirements.

Do not claim that any target has already been achieved.

## 9. User stories and acceptance criteria

Create at least **10 meaningful user stories**.

Use stable IDs:

- `US-01`
- `US-02`
- `AC-01`
- `AC-02`

Use the standard format:

As a [type of visitor], I want [functionality], so that [benefit].

Include realistic personas:

- Recruiter.
- Technical hiring manager.
- University teacher.
- Fellow student.
- Mobile visitor.
- Kazakh-speaking visitor.
- Russian-speaking visitor.
- English-speaking visitor.
- Keyboard-only visitor.

Write acceptance criteria using Given / When / Then.

Map each user story and acceptance criterion to relevant functional or non-functional requirements.

Avoid redundant or artificially inflated requirements.

## 10. Agile planning

Create a prioritized product backlog using MoSCoW:

- Must have.
- Should have.
- Could have.
- Won't have.

Include:

- Backlog ID.
- Task description.
- Related requirements.
- Priority.
- Dependencies.
- Proposed iteration.
- Initial status.
- Expected deliverable.

Plan at least two meaningful Agile iterations.

Suggested structure:

### Iteration 1 — Core Website

Requirements, architecture, initial implementation, essential content, navigation, and multilingual foundation.

### Iteration 2 — Quality & Release

Complete localization, accessibility, responsive behavior, testing, agentic review, deployment, and final documentation.

Map all seven development phases to these iterations.

Prepare a realistic milestone schedule ending before the assignment deadline.

Do not record any iteration or milestone as completed without actual evidence.

## 11. Content inventory

Create a multilingual content inventory covering all mandatory website sections.

Include:

- Content ID.
- Section.
- Content description.
- English version or status.
- Russian version or status.
- Kazakh version or status.
- Information source.
- Content owner.
- Verification status.
- Publication approval status.
- Privacy classification.
- License or copyright information when applicable.

Prepare preliminary translations only for confirmed information.

Mark missing information as `OWNER_INPUT_REQUIRED`.

Mark translations that require native-speaker or owner review as `REVIEW_REQUIRED`.

Do not present unverified information as final website content.

Include a separate inventory for photographs, icons, illustrations, fonts, certificates, and other external assets.

Avoid adding unnecessary copyrighted assets.

## 12. Privacy and ethical risk assessment

Classify personal information as:

- Public.
- Private.
- Omitted.

Prepare a risk assessment addressing:

- Oversharing personal information.
- Exposure of student identifiers.
- Copyright and licensing violations.
- Publication of confidential project information.
- False or exaggerated AI-generated claims.
- Bias in AI-generated content.
- Incorrect translations.
- Account security.
- Exposed credentials.
- Unauthorized publication of third-party information.
- External link safety.
- Unnecessary tracking.
- Dependency and supply-chain risks.

For each risk include:

- Risk ID.
- Description.
- Likelihood.
- Impact.
- Mitigation.
- Residual risk.
- Owner.

Prepare a preliminary privacy statement in English, Russian, and Kazakh that matches the planned static architecture.

Do not claim absolute privacy guarantees or make unsupported legal claims. The hosting provider may process technical request information.

## 13. Requirements traceability matrix

Create an initial Requirements Traceability Matrix.

Include:

- Requirement ID.
- User story ID.
- Acceptance criterion ID.
- Planned implementation component.
- Planned test ID.
- Verification method.
- Current verification status.
- Evidence location.

Every acceptance criterion must map to at least one planned test.

Prepare at least 12 meaningful planned tests covering:

- Navigation.
- English language switching.
- Russian language switching.
- Kazakh language switching.
- Language persistence.
- Desktop layout.
- Mobile layout.
- External links.
- Accessibility.
- Browser compatibility.
- Graceful error handling.
- Production deployment.

Add theme switching and other relevant tests where appropriate.

For forms and authentication, document why they are out of scope instead of creating fictitious tests.

All unexecuted tests must be marked `NOT_RUN`.

Do not fabricate test results or execution evidence.

## 14. Teacher supervision checkpoints

Prepare a checkpoint register containing all five required checkpoints:

1. Requirements approval.
2. Design approval.
3. Prototype review.
4. Quality review.
5. Launch review.

For each checkpoint include:

- Expected materials.
- Approval criteria.
- Planned phase.
- Actual date.
- Teacher feedback.
- Required changes.
- Evidence.
- Status.

Mark checkpoints without actual teacher feedback as `PENDING`.

Do not invent teacher approvals, feedback, meetings, dates, or signatures.

Create a short change log template to record actual changes after supervision checkpoints.

Phase 00 completion means the documentation is ready for owner and teacher review. It does not mean teacher approval has already been obtained.

## 15. AI workflow and evidence

The assignment requires at least six meaningful AI exchanges covering:

- Planning.
- Implementation.
- Testing.
- Debugging.
- Refactoring.
- Review.

Start preserving AI evidence from this phase.

Create an AI evidence register containing:

- Exchange ID.
- Date.
- Development phase.
- Tool name.
- Model name, if visible.
- Exact prompt location.
- Complete response location.
- Output used.
- Problems identified.
- Changes made.
- Verification methods.
- Owner evaluation.

Save this exact prompt verbatim as the Phase 00 planning prompt.

Preserve actual AI responses whenever technically possible.

If the complete final response cannot be saved before the current Codex session finishes, explicitly report that limitation and request that the owner export or save it.

Never generate fake historical prompts or responses.

Do not fabricate model identifiers.

The initial website-generation prompt and first usable frontend output must be preserved separately during Phase 02.

Prepare an agentic review decision log for future use, supporting:

- At least three accepted suggestions.
- At least one corrected suggestion.
- At least one rejected suggestion.

Do not invent review findings during Phase 00.

## 16. Repository documentation

Inspect the existing repository before making changes.

Preserve existing files and unrelated work.

Create or update the following documentation structure:

```text
personal-portfolio/
├── README.md
├── AGENTS.md
├── .gitignore
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── ROADMAP.md
    ├── requirements/
    │   ├── REQUIREMENTS.md
    │   ├── USER_STORIES.md
    │   └── TRACEABILITY_MATRIX.md
    ├── planning/
    │   ├── PRODUCT_BACKLOG.md
    │   ├── ITERATION_PLAN.md
    │   ├── TEACHER_CHECKPOINTS.md
    │   └── CHANGE_LOG.md
    ├── content/
    │   ├── CONTENT_INVENTORY.md
    │   ├── ASSET_INVENTORY.md
    │   └── OWNER_INPUT_REQUIRED.md
    ├── privacy/
    │   ├── PRIVACY_CLASSIFICATION.md
    │   ├── ETHICAL_RISK_ASSESSMENT.md
    │   └── PRIVACY_STATEMENT.md
    ├── testing/
    │   └── TEST_PLAN.md
    ├── ai-evidence/
    │   ├── AI_USE_REGISTER.md
    │   ├── AGENTIC_REVIEW_LOG.md
    │   └── prompts/
    │       └── PHASE_00_PLANNING.md
    └── phase-00/
        ├── ASSIGNMENT_COMPLIANCE.md
        └── PHASE_00_SUMMARY.md
```

Equivalent organization is acceptable if every required deliverable remains easy to locate.

### README.md

Include:

- Project overview.
- Project goals.
- Planned functionality.
- Proposed technology stack.
- Current development status.
- Development roadmap.
- Documentation links.
- Privacy considerations.
- Planned hosting platform.

Do not include a fabricated live website URL, working installation instructions for nonexistent code, or test badges.

### AGENTS.md

Include:

- Project scope.
- Development phases.
- Architecture constraints.
- Planned technology stack.
- Coding conventions.
- Accessibility requirements.
- Localization conventions.
- Testing expectations.
- Privacy and security rules.
- AI evidence requirements.
- Git workflow.
- Acceptance criteria.
- Phase boundaries.
- Rules against fabricated evidence.
- Rules against unapproved personal-data publication.

Future agents must read the relevant project documentation before implementing changes.

Add or update `.gitignore` to protect credentials, local files, temporary artifacts, and private evidence.

Preserve any existing license. Do not add a new project license without owner approval.

## 17. Assignment compliance

Create an assignment compliance matrix mapping all eight assessed TSIS tasks:

- T1 — Requirements baseline and Agile plan.
- T2 — Content, privacy and ethical review.
- T3 — Software design and UML models.
- T4 — Vibe-coded implementation.
- T5 — Multilingual and accessible experience.
- T6 — Testing, security and quality improvement.
- T7 — Repository, AI workflow and agentic code review.
- T8 — Deployment, launch evidence and reflection.

For each assignment requirement include:

- Assignment task.
- Requirement description.
- PDF page reference, if verified.
- Responsible development phase.
- Expected deliverable.
- Evidence location.
- Current status.

Preserve the final submission requirements:

1. `01_Report.pdf`
2. `02_Source` or repository link
3. `03_AI_Evidence.pdf`
4. `04_Demo.txt`
5. `05_presentation.pptx`

Remember that the final reflection must contain 400–600 words.

Do not create final submission documents during Phase 00.

If the assignment PDF is unavailable, clearly mark page references as unverified rather than inventing them.

## 18. Documentation quality

Write project documentation in clear, natural B1–B2 English suitable for a university Software Engineering assignment.

Use professional Markdown formatting.

Avoid unnecessary academic jargon, repetition, and generic AI-generated filler.

Maintain consistent terminology, stable IDs, and cross-document references.

All documents must be internally consistent.

Do not include private owner information in a public repository. If owner input or evidence requires private information, keep it outside tracked files and document only non-sensitive placeholders.

## 19. Git workflow

Before starting:

1. Inspect the current branch and repository status.
2. Identify existing files and unrelated modifications.
3. Determine whether the repository is empty or initialized.
4. Avoid destructive commands.

If the repository has an existing base commit, create a separate branch:

`docs/phase-00-requirements`

If the repository is empty, establish the minimum initial repository structure safely and use an appropriate documentation branch.

Use meaningful commits, for example:

- `docs: define portfolio project scope and roadmap`
- `docs: establish requirements and agile backlog`
- `docs: add content inventory and privacy assessment`
- `docs: establish traceability and AI evidence workflow`

Push the branch if remote access is available.

If GitHub supports it, create a pull request targeting `main` for owner review.

Do not merge the pull request automatically.

Do not modify unrelated repositories.

## 20. Phase 00 verification

Before finishing, verify:

- At least 12 functional requirements exist.
- At least 10 non-functional requirements exist.
- At least 10 user stories exist.
- Acceptance criteria use Given / When / Then.
- Requirement IDs and references are valid and unique.
- At least two Agile iterations are planned.
- All mandatory website sections are included.
- All three languages are covered in the content plan.
- All acceptance criteria map to planned tests.
- At least 12 tests are planned.
- Privacy and ethical risks are documented.
- All five supervision checkpoints are present.
- All eight assignment tasks are mapped.
- The exact current planning prompt is preserved.
- No fake evidence or teacher approvals exist.
- No sensitive personal information or secrets are tracked.
- Markdown links and internal references work.
- No frontend implementation has been started.

Use appropriate automated document validation where practical.

Report the actual commands executed and their results.

## 21. Final response

After completing Phase 00, provide a concise but complete implementation report containing:

1. Executive summary.
2. Created and modified files.
3. Actual requirement, user story, acceptance criterion, and planned test counts.
4. Assignment compliance status.
5. Verification commands and actual results.
6. Missing owner information.
7. Risks, unresolved decisions, and limitations.
8. Git branch, commit identifiers, and pull request URL, if created.
9. AI evidence preservation status.
10. Phase 01 readiness assessment.

Clearly separate completed work from planned work.

Do not proceed to Phase 01.

Stop after Phase 00 is complete and ready for owner review.

## Complete response

Public copy of the visible commentary and final response, with the same stated redactions. Raw tool execution logs remain in the private session. The complete visible final text is retained below.

I’ll read the attached request and inspect the workspace before making changes.

I found the TSIS assignment PDF in Downloads. I’ll use the PDF skill to check every page against the brief before writing the requirements. The exact prompt includes a restricted project link, so I’ll preserve it in Git-ignored evidence and track a checksum in the repository.

The PDF confirms the eight assessed tasks, five supervision checkpoints, and submission deadline. It also lists form checks while allowing professional links as the contact method. I’ll document that applicability question for the teacher and plan tests for the site’s actual controls.

The requirements, user stories and test plan are drafted. Public GitHub README files support the short descriptions for Hotel Booking API and Pythoria. Project contributions, release status and permission to feature them still need owner confirmation.

The document checks passed for all 26 requirements, 19 acceptance criteria, 23 planned tests and 92 local links. I’ll commit the documentation and push the review branch to GitHub.


**Phase 00 is complete and ready for owner and teacher review.** I pushed `docs/phase-00-requirements` and opened [PR #1](https://github.com/bdaniyar/personal-portfolio/pull/1) against `main`. The PR is open and unmerged. Phase 01 and frontend work remain pending.

I updated `README.md` and created 23 files, including `AGENTS.md`, `.gitignore`, and the requirements, planning, privacy, testing and evidence documents. The baseline contains **14 functional requirements, 12 non-functional requirements, 14 user stories, 19 Given / When / Then criteria, and 23 planned tests**. Every criterion maps to a planned test. The two iterations cover all seven phases. [Documentation index]([REDACTED_LOCAL_PATH]) · [All changed files](https://github.com/bdaniyar/personal-portfolio/pull/1/files)

**Assignment compliance.** I reviewed all 54 pages and mapped all eight assessed tasks to verified page references, including the five-part submission and 400–600 word reflection. All five teacher checkpoints are `PENDING` and all 23 product tests are `NOT_RUN`. The PDF lists form tests and allows professional links for contact. The plan uses links and records form-test applicability for teacher confirmation. [Compliance matrix]([REDACTED_LOCAL_PATH]) · :codex-file-citation{path="[REDACTED_LOCAL_PATH] 14 - Software Engineering - TSIS 01.pdf" purpose="source"}

**Verification.** The Python validator checked 24 Markdown tables, 92 local links, ID consistency, traceability, statuses and candidate credential or restricted-content patterns. `cmp`, `shasum -a 256` and `git check-ignore` verified the exact prompt and its private location. Both `git diff --cached --check` and `git diff --check origin/main...HEAD` passed. `git status --short --branch` showed a clean branch, and GitHub reported the same head commit. Commits are `77730c0`, `c0994e8`, `49198cc` and `29ddc5b`.

**Owner review and Phase 01 readiness.** The main gaps are the approved display name, exact major, previous school, completed learning, achievements, activities, hobbies, plans, professional contact and project contributions or permissions. The translation drafts also need review. The baseline is ready to take to the requirements checkpoint before design starts. [Owner checklist]([REDACTED_LOCAL_PATH]) · [Teacher checkpoints]([REDACTED_LOCAL_PATH])

**AI evidence.** One real planning exchange is registered. The exact prompt, progress messages and this report are saved in ignored local storage because the raw prompt contains a restricted link. The tracked receipt contains its checksum. The owner evaluation and private handoff for the final evidence package remain pending. [AI evidence register]([REDACTED_LOCAL_PATH])


## Output used

The PHASE 00 source and documentation are retained in Git.

## Problems found

See the actual response above and the corresponding phase summary. No historical findings were added.

## Changes made

The changes described in the preserved response and Git history.

## Verification sources

Private prompt and response files, phase documentation and actual Git commits.

## Owner evaluation

Pending owner evaluation.
