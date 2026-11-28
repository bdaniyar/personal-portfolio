# Assignment compliance matrix

Primary source: *Lesson 14 - Software Engineering - TSIS 01.pdf*, 54 pages. The local assignment PDF was reviewed on November 28, 2026. Page numbers below are PDF page numbers, counted from the first page. The course deadline is **December 6, 2026 at 23:59:59** (p. 52). The planning schedule uses Almaty time.

## Assessed tasks

| Task | Requirement | Verified PDF pages | Responsible phase | Expected deliverable | Evidence location | Current status |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | Define audience, scope, goals, constraints, risks and exclusions. Write measurable requirements, Given / When / Then criteria with stable IDs, and a prioritized backlog over at least two iterations. Record changes after supervision. | 18–19, 49 | 00, 01–06 for updates | Scope, requirements, backlog, two iterations and supervision changes | [Overview](../PROJECT_OVERVIEW.md), [requirements](../requirements/REQUIREMENTS.md), [stories](../requirements/USER_STORIES.md), [backlog](../planning/PRODUCT_BACKLOG.md), [iterations](../planning/ITERATION_PLAN.md), [change log](../planning/CHANGE_LOG.md) | Baseline ready for review. Checkpoints pending. |
| T2 | Inventory three languages and reused assets. Classify personal details, obtain permission for third-party information and photos, assess ethical risks and provide professional contact. | 10–11, 20–21, 34–35 | 00, 03–05 | Inventory, approvals, risk and classification registers, contact and privacy text | [Content](../content/CONTENT_INVENTORY.md), [assets](../content/ASSET_INVENTORY.md), [classification](../privacy/PRIVACY_CLASSIFICATION.md), [risk](../privacy/ETHICAL_RISK_ASSESSMENT.md), [privacy statement](../privacy/PRIVACY_STATEMENT.md) | Planning drafts ready. Content, permissions and language review pending. |
| T3 | Design a sitemap and desktop/mobile wireframes. Provide one use-case or sequence diagram and one component or class diagram in editable source. Explain structure, navigation, languages and storage, record at least two trade-offs and license reuse. | 22–23 | 01 | Sitemap, wireframes, two Mermaid diagram sources, architecture and decisions | [Roadmap and evidence plan](../ROADMAP.md) | Planned |
| T4 | Build an original first version with an AI coding assistant. Save the exact initial prompt and first usable output, structure content and code, keep meaningful commits and inspect generated files and dependencies. Use free vibe-coding access and identify the platform. | 6, 9, 24–25, 47–48 | 02–03 | Static prototype, generation evidence, code hygiene and repository documentation | [README](../../README.md), [AGENTS](../../AGENTS.md), [AI register](../ai-evidence/AI_USE_REGISTER.md) | Instructions in place. Implementation and generation planned. |
| T5 | Deliver complete Kazakh, Russian and English essentials. Keep location when switching, set HTML language and UTF-8, review translations and verify deployed Kazakh/Cyrillic and accessibility. | 7, 26–27, 34–35, 50 | 01–03, 04–05 verification | Three complete locales, accessible controls, metadata, desktop and mobile behavior | [Content](../content/CONTENT_INVENTORY.md), [test plan](../testing/TEST_PLAN.md) | Planned. Draft inventory exists. |
| T6 | Trace each criterion to real results, execute at least 12 tests over required applicable areas and test manually with at least one other person. Review HTTPS, input validation, secrets, recovery, authentication if used and source backup. Record defects and corrections. | 28–29, 32 | 00 for plan, 04–05 execution | Traceability, local and hosted tests, peer record, defect and security evidence | [Traceability](../requirements/TRACEABILITY_MATRIX.md), [test plan](../testing/TEST_PLAN.md) | Plan ready. All product tests are NOT_RUN. Form applicability needs teacher confirmation. |
| T7 | Use repository history and relevant AI context. Preserve at least six real exchanges, exact prompts and complete responses, and tool/model when visible. Verify the agent’s review and justify three accepted, one corrected and one rejected suggestion. | 25, 30–31, 44, 48 | 00–06, review in 04 | Commit history, AI evidence and verified review decisions | [AI register](../ai-evidence/AI_USE_REGISTER.md), [review log](../ai-evidence/AGENTIC_REVIEW_LOG.md) | Planning exchange logged. Later exchanges and review planned. |
| T8 | Deploy on a free InfinityFree subdomain over HTTPS through File Manager or FTP and verify the hosted site. Identify the release, URL, commit, date, screenshots and limitations. Provide a 400–600 word reflection and explain the work in a demonstration. | 12–16, 32–33, 43–45, 49–53 | 05–06 | HTTPS deployment, hosted evidence, release tag or archive, reflection, demonstration and submission package | [Roadmap](../ROADMAP.md), [schedule](../planning/ITERATION_PLAN.md), [test plan](../testing/TEST_PLAN.md), [checkpoints](../planning/TEACHER_CHECKPOINTS.md) | Planned |

## PDF and owner brief

- The PDF minimums are 8 functional requirements, 6 non-functional requirements and 6 user stories (pp. 18–19). The owner’s higher minimums of 12, 10 and 10 are compatible.
- The PDF lists forms in the expected test areas (pp. 28, 32) and allows a professional link as the contact method (p. 35). The static link-only scope fits the content requirement. Document the form and authentication exclusions, test actual controls and links, and confirm form applicability at CP-01. Authentication is optional (pp. 11, 29).
- The example hostname on p. 13 includes a student-ID pattern. The privacy requirement on p. 10 takes priority for this project. Use a subdomain that contains no student number.
- Any free vibe-coding platform is allowed (p. 47). Bolt.new is the owner’s proposed first-generation tool. Keep the GitHub source and the actual Vibe Coding Platform repository or project link required by p. 43.
- Design references on pp. 36–41 are for inspiration. Original individual work is required (p. 9). The original layout and detailed design decisions belong to Phase 01.
- The PDF asks for exact AI exchanges (p. 44), and the planning prompt includes material withheld from public sharing. Preserve the exact record privately and confirm any restricted evidence handoff with the teacher. Public repository copies omit restricted details.

## Final submission package

Phase 06 prepares the following items. The assignment requires the specified format (pp. 43–45, 52–53).

| Required item | Contents and treatment | Verified PDF page |
| --- | --- | --- |
| `01_Report.pdf` | Requirements, backlog, ethics, design decisions, diagrams, traceability, tests, launch evidence and a 400–600 word reflection. Cover what changed from first prompt to launch, what was verified, remaining limits and the next improvement. | 33, 43 |
| `02_Source` or repository link | Complete source, README, repository instructions, editable diagram sources, license information and the GitHub and Vibe Coding Platform repository or project links. | 43 |
| `03_AI_Evidence.pdf` | Exact prompts and complete responses for at least six meaningful exchanges, plus the student’s own evaluations. | 44 |
| `04_Demo.txt` | Public HTTPS URL, final commit identifier and known limitations. Test credentials apply only if login is required. Account passwords are excluded. | 44–45 |
| `05_presentation.pptx` | Development history, key features and attributes, challenges and report summary. | 45 |

The [checkpoint register](../planning/TEACHER_CHECKPOINTS.md) covers requirements, design, prototype, quality and launch. At the demonstration, the student should be able to explain the code, architecture, AI-assisted decisions, security choices and remaining limitations (pp. 49–51).
