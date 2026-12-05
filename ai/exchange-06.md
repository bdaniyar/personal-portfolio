---
id: 6
date: 2026-12-05
tool: OpenAI Codex
model: gpt-6.1-sol
stage: review
---
## Prompt summary

Actual separate Phase04.4 independent review and release-readiness exchange. Preserve original independent findings before code changes, make delegated evidence-based decisions, verify justified corrections and prepare a Phase05handoff without merge/deploy/final release.

## Exact prompt

Untouched private prompt SHA-256: 685e201b6a8e0ea43e275752d33021f882c7b6031c362a8bc53871af005bfcf9. No content redaction of the attached task prompt. Public formatting normalizes trailing line whitespace; exact private bytes remain authoritative. The original conversation and private originals remain authoritative.

````text
# Phase 04.4 — Independent Agentic Code Review and Release Readiness

Continue the existing TSIS project:

https://github.com/bdaniyar/tsis01-24B031718

Current branch: `test/phase-04-quality`.

Latest verified application code commit: `9d7af98`.

Deadline: December 6, 2026, 23:59 UTC+5.

Phases 00–04.3 are complete. This is the final required AI activity before deployment.

## 1. Current baseline

The latest verified implementation has:

- Chrome: 40/40 PASS.
- WebKit: 40/40 PASS.
- Production compatibility: 22/22 PASS.
- Teacher compatibility: 3/3 per engine.
- Acceptance cases: 17 PASS, 0 FAIL, 6 PENDING out of 23.
- Acceptance criteria: 16 PASS, 3 PENDING out of 19.
- Zero axe violations in 30 sampled states, with documented incomplete contrast checks behind open menus.
- Reproducible production output from a clean checkout.
- Owner-approved EN/RU/KK content.
- Previously reported zero npm vulnerabilities.
- Two confirmed application defects fixed and verified.
- Three targeted refactoring improvements completed.

The previous Lighthouse production result was 100/100 with approximately 0.902-second median LCP. This measurement belongs to Phase 04.2 and must not be described as a new Phase 04.4 result.

The website is already functional. Do not redesign it, restart the project or introduce optional features.

## 2. Review context

Read the actual current source, tests and project documentation.

At minimum inspect:

- README.md.
- AGENTS.md.
- LICENSES.md.
- submission.json.
- docs/01_requirements.md through docs/08_checkpoints.md.
- docs/requirements.csv.
- docs/tests.csv.
- Requirements Traceability Matrix.
- docs/testing/DEFECT_REGISTER.md.
- docs/phase-04-2/VERIFICATION_RESULTS.md.
- docs/phase-04-3/REFACTORING_REPORT.md.
- Existing AI exchanges.
- Application source under frontend/src/.
- Production build scripts.
- Official submission validation scripts.
- Current production files under root src/.
- Dependency manifests and lockfiles.
- Original assignment PDF and updated Submission Guide, if available.

Preserve the existing Git history and original AI-generated version tag.

## 3. Independent review process

Perform a genuine independent review before changing application code.

If supported, delegate review to a separate read-only subagent that has not implemented the previous changes.

Alternatively, perform a clearly separated review pass from the current immutable candidate and preserve its complete findings before making corrections.

Do not fabricate a separate reviewer or claim that a subagent was used if one was not actually available.

The reviewer should inspect the project rather than assume that previous passing tests prove correctness.

Preserve the original review output separately from later decisions and implementation.

## 4. Review categories

Inspect the following areas.

### Correctness

- Navigation and direct fragment behavior.
- Language switching.
- Theme switching.
- Browser preference handling.
- Responsive header.
- Menu state and lifecycle.
- Optional content handling.
- Content reference consistency.
- External destinations.

### Security and privacy

- Unsafe URL handling.
- Public asset validation.
- Release fixture exclusion.
- Exposed secrets.
- Confidential project information.
- Unnecessary personal information.
- Browser storage.
- External network requests.
- Dependency risks.
- Accuracy of the privacy statement.

### Accessibility

- Keyboard navigation.
- Visible focus.
- Heading hierarchy.
- Semantic landmarks.
- Accessible control names.
- Responsive reflow.
- Text enlargement.
- Touch targets.
- Reduced motion.
- Known browser-platform limitations.

### Maintainability

- Component responsibilities.
- Code duplication.
- Type safety.
- Error handling.
- Static content indexes.
- ResizeObserver lifecycle.
- CSS source scoping.
- Unnecessary complexity.
- Build and deployment reproducibility.

### Testing quality

- Missing meaningful regression coverage.
- False-positive assertions.
- Environment-specific assumptions.
- Acceptance criterion coverage.
- Honest PASS/FAIL/PENDING reporting.
- Evidence reproducibility.

### Academic submission compliance

- Official repository structure.
- Exact JSON and CSV schemas.
- All 59 baseline requirement/story/criterion records.
- Mandatory language and section markers.
- Initial AI-generation evidence.
- All required AI exchange categories.
- License attribution.
- Release readiness.
- Known remaining submission requirements.

## 5. Review findings

For each genuine finding or improvement proposal, record:

- Stable review ID.
- File and relevant line or component.
- Description.
- Severity or improvement priority.
- Why the issue matters.
- Reproduction evidence, when applicable.
- Proposed improvement.
- Potential trade-offs.
- Recommended verification.

Separate confirmed defects, maintainability recommendations, optional enhancements and environment limitations.

Do not invent defects to satisfy assignment quantities.

## 6. Mandatory review decisions

The assignment requires at least:

- Three accepted AI suggestions.
- One corrected AI suggestion.
- One rejected AI suggestion.

Generate a sufficient set of genuine, independently checked review proposals.

Evaluate the proposals against the actual project scope and available evidence.

### Accepted

Accept justified, useful and proportionate improvements.

Implement accepted suggestions when possible and verify the actual outcome.

### Corrected

Identify an actual AI suggestion whose original proposal is incomplete, overbroad, unnecessarily risky or unsuitable for this project.

Preserve its original wording.

Explain the problem with the proposed approach.

Develop a more appropriate alternative and verify it when implemented.

Do not simply relabel an accepted suggestion as corrected.

### Rejected

Identify an actual review suggestion that should not be implemented.

Explain the rejection using project requirements, trade-offs, source evidence or unnecessary complexity.

Preserve the original suggestion and the rejection rationale.

Do not invent an unreasonable suggestion merely to fill the rejected category.

If the first review produces too few meaningful suggestions, conduct a genuine additional review of areas not yet covered.

The owner delegates routine technical evaluation and implementation decisions. Record decisions as delegated engineering decisions, not as separate human observations that did not occur.

## 7. Official review table

Complete:

`docs/05_ai_review.md`

Use the exact required table structure:

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |

Include at least three Accepted, one Corrected and one Rejected decisions supported by genuine review findings.

For corrected suggestions, preserve both the original proposal and the corrected alternative in the supporting review documentation.

Each accepted or corrected implementation must reference actual verification.

Rejected suggestions should reference the relevant requirements, source or trade-off evidence.

Do not leave the final review table filled with generic statements or unsupported decisions.

## 8. Implement justified improvements

Make only low-risk, meaningful changes justified by the review.

Prefer improvements involving:

- Real correctness issues.
- Defensive validation.
- Regression coverage.
- Build reliability.
- Accessibility.
- Maintainability.
- Submission consistency.
- Privacy or security hardening.

Do not make unnecessary code changes merely to increase the number of accepted suggestions.

Do not add:

- Backend services.
- Databases.
- Authentication.
- New website sections.
- Analytics.
- Contact forms.
- Paid services.
- Unnecessary dependencies.
- New visual designs.

Preserve the approved portfolio content and appearance.

## 9. Regression verification

After any changes, run:

- TypeScript checking.
- Review build.
- Production build.
- Complete Chrome and WebKit regression.
- Production compatibility tests.
- Teacher compatibility tests.
- Relevant accessibility checks.
- Official submission validator.
- Dependency and source audit.
- Git diff validation.

Verify that root src/ is the actual current production output.

Preserve all existing regression coverage.

Only add or modify tests for genuine improvements, documented incorrect assumptions or additional meaningful verification.

Do not weaken valid tests.

Repeat Lighthouse measurements only when justified by runtime changes, or when obtaining final release-candidate performance evidence is useful.

Record the actual candidate and measured results.

Do not copy historical metrics as current measurements.

## 10. Final acceptance readiness

Review all six pending acceptance cases:

- TC-06 — external destination verification.
- TC-11 — physical-device portion of responsive verification.
- TC-17 — independent peer usability.
- TC-18 — remaining browser/device compatibility.
- TC-21 — hosted HTTPS verification.
- TC-23 — final hosted privacy verification.

Review pending criteria:

- AC-08.
- AC-18.
- AC-19.

Determine which parts can genuinely be completed now.

Do not falsely mark unavailable browsers, physical devices, independent peer sessions or hosted checks as passed.

Keep the LinkedIn HTTP 999 limitation documented unless a real successful verification occurs.

Do not repeatedly retry the same unavailable Firefox environment.

Prepare the remaining checks for Phase 05.

## 11. AI evidence

Complete the official final required AI exchange:

`ai/exchange-06.md`

Follow the exact official template.

Preserve:

- Actual date.
- Actual tool and model.
- Prompt summary.
- Exact submitted prompt.
- Complete actual response.
- Original independent review findings.
- Decisions and reasons.
- Changes made.
- Verification sources.
- Owner evaluation status.

Preserve private originals and disclose any necessary public redactions.

Do not invent missing historical responses.

Verify that all six mandatory activity categories are now represented by genuine exchanges:

1. Planning.
2. Implementation.
3. Testing.
4. Debugging.
5. Refactoring.
6. Review.

Additional genuine design and UI refinement exchanges may remain.

## 12. Prepare Phase 05 deployment handoff

Create a concise deployment-ready checklist.

Confirm:

- Production build succeeds.
- Root src/ contains the required upload files.
- No backend runtime is needed.
- The static entry point and assets resolve correctly.
- The final production files contain no review notice or fixture content.
- Required license notices are included.
- All three languages are available.
- The website can be uploaded directly to InfinityFree htdocs.
- The source commit and build checksums are recorded.

List the exact remaining hosting actions and hosted tests.

Do not deploy yet.

Do not request hosting passwords, FTP credentials or account secrets in the public repository or AI evidence.

## 13. Git workflow

Continue on `test/phase-04-quality`.

Use meaningful commits separating:

- Original independent review findings.
- Accepted and corrected improvements.
- Regression evidence.
- Official review decisions and documentation.

Push the actual completed work.

Prepare a safe integration plan for PR #4 and the quality branch.

Do not merge without owner authorization.

Do not create the final v1.0 tag.

## 14. Final report

Return:

1. Independent review method.
2. Actual findings and proposed improvements.
3. Accepted, corrected and rejected decisions.
4. Implemented changes.
5. Regression results.
6. Updated acceptance counts out of 23.
7. Criterion coverage out of 19.
8. Security and accessibility findings.
9. Current production build status.
10. Location of the official review table.
11. AI evidence completion status.
12. Commit identifiers and branch.
13. Deployment readiness.
14. Exact remaining owner actions and release limitations.

Work efficiently and independently.

Do not repeatedly ask for personal information, content approval or ordinary technical decisions.

Avoid unnecessary documentation duplication.

Stop after Phase 04.4 is complete and the application is ready for Phase 05 deployment.

Do not generate the final PDFs, presentation or v1.0 release yet.
````

### Actual user/context steering

````text
[
  {
    "timestamp": "2026-12-04T20:07:06.763Z",
    "text": "\n# Files pasted by the user:\n\n## \"# Phase 04.4 — Independent Agentic Code Review and Release Readiness Continue t…\": [REDACTED_LOCAL_PATH] text.txt\n\nPasted text contains the user's request.\n\n## My request:\n\n"
  },
  {
    "timestamp": "2026-12-05T07:33:46.779Z",
    "text": "# AGENTS.md instructions for [REDACTED_LOCAL_PATH]<INSTRUCTIONS>\nThese AGENTS.md instructions replace all previously provided AGENTS.md instructions.\n\n# Repository instructions\n\n## Scope and phases\n\nThis is an individual KBTU assignment and a professional Python backend portfolio. Read the [scope](docs/PROJECT_OVERVIEW.md), [roadmap](docs/ROADMAP.md), [requirements](docs/requirements/REQUIREMENTS.md), [backlog](docs/planning/PRODUCT_BACKLOG.md), [test plan](docs/testing/TEST_PLAN.md), [assignment compliance](docs/phase-00/ASSIGNMENT_COMPLIANCE.md) and relevant content and privacy documents before changing a feature or baseline.\n\nPhase 00 covers requirements, planning and privacy. Phase 01 covers design and UML. Phase 02 covers frontend implementation. Phase 03 covers localization and polish. Phase 04 covers testing, security and agentic review. Phase 05 covers deployment and hosted verification. Phase 06 covers documentation and submission. Work only within the requested phase. Before frontend work, read the [design review packet](docs/phase-01/DESIGN_REVIEW_PACKET.md), [architecture](docs/design/ARCHITECTURE.md), [content model](docs/design/CONTENT_MODEL.md) and [design traceability matrix](docs/design/DESIGN_TRACEABILITY.md). Record real teacher feedback in the [checkpoint register](docs/planning/TEACHER_CHECKPOINTS.md) and resulting changes in the [change log](docs/planning/CHANGE_LOG.md).\n\n## Architecture and conventions\n\n- Plan for a static HTTPS site on a free InfinityFree subdomain. Keep content separate from presentation. Backend services, databases, SSR, authentication, registration, processing forms, analytics and paid infrastructure are out of scope.\n- Use the implemented React, TypeScript, Vite, Tailwind CSS, i18next and react-i18next foundation. CSS and native controls handle motion and icons. Use LocalStorage only for approved non-sensitive preferences. Use Mermaid for editable UML, OpenAI Codex for the initial prototype and engineering, and GitHub for source history. The owner approved the switch from Bolt.new. Teacher confirmation of the platform indication is pending.\n- Use descriptive names, typed props and data, focused components, semantic HTML and consistent formatting. Reuse existing components where practical. Record versions, commands and license information once the code exists. Follow the [README commands](README.md) for type checking, smoke tests and local builds. Run the release gate against approved data only.\n- Aim for WCAG 2.2 AA. Provide meaningful landmarks and headings, keyboard operation, visible focus, contrast, descriptive links and appropriate image alternatives. Honor reduced motion and test at 320 CSS pixels.\n- Use locale codes `en`, `ru` and `kk`, UTF-8, matching translation keys and an updated HTML `lang`. Localize labels, errors, titles and available metadata. Keep the visitor in the same page or section when switching. Confirm meaning and glyphs with owner or language reviewers.\n\n## Testing, privacy and evidence\n\n- Follow the [traceability matrix](docs/requirements/TRACEABILITY_MATRIX.md). Use Vitest, React Testing Library, Playwright and axe-core where suitable, plus manual keyboard, device, language and hosted checks. Include at least one other person in manual testing. Record actual output, defects, fixes and retests. Keep unexecuted tests as `NOT_RUN`.\n- Publish only verified, owner-approved content. Secure permission for any information about others. Keep grades, student IDs, addresses, phone numbers, private documents, credentials and unapproved contact details out of Git, generated assets, shared prompts and the site. Exclude confidential recruitment material. Check staged files, asset metadata, destination links and releases. Use a public GitHub identity and an approved public or noreply commit email when publishing.\n- Preserve exact prompts and complete responses for real exchanges as described in the [AI use register](docs/ai-evidence/AI_USE_REGISTER.md). Save the initial generation prompt and first usable output separately. Protect raw evidence, confirm findings independently and record the owner’s own evaluations. Fabricated claims, approvals, test results and AI records are prohibited.\n- Inspect Git status first. Preserve existing unrelated changes and licenses. Use a phase branch, stage only relevant files, make meaningful commits and open a review PR against `main` when asked. Approval and merge are owner decisions.\n\n## Acceptance\n\nComplete the requested phase deliverables and verify them against their criteria. A release needs all approved required content in three languages, keyboard and responsive usability, a successful static build, working HTTPS and assets, executed and traceable tests, actual review evidence and the required submission files. Keep optional features clearly identified. Record unresolved items and current evidence without inferring approval or success.\n\n## December 4 official template\n\nEditable application code and its npm lockfile now live under frontend/. Root npm scripts forward development, typecheck and browser commands. Root src/ is reserved for validated static upload files. Use npm run build for production promotion. The official schemas and browser markers are documented in [the update](docs/phase-03/COMPLIANCE_UPDATE.md). Keep submission identifiers only in required metadata and repository references. Preserve the original generation tag and historical AI records.\n\n</INSTRUCTIONS>"
  },
  {
    "timestamp": "2026-12-05T07:33:46.792Z",
    "text": "продолжай\n"
  }
]
````

### Reviewer repository context retained by the session

The separate reviewer used fork_turns=none and the actual gpt-6.1-sol model. The visible session retains repository/environment context; delegation transport messages are not available as plaintext in this export. This block is context, not a fabricated reconstruction of those requests. The actual review and follow-up response are preserved below; local paths are redacted publicly.

````text
[
  "# AGENTS.md instructions for [REDACTED_LOCAL_PATH]<INSTRUCTIONS>\n# Repository instructions\n\n## Scope and phases\n\nThis is an individual KBTU assignment and a professional Python backend portfolio. Read the [scope](docs/PROJECT_OVERVIEW.md), [roadmap](docs/ROADMAP.md), [requirements](docs/requirements/REQUIREMENTS.md), [backlog](docs/planning/PRODUCT_BACKLOG.md), [test plan](docs/testing/TEST_PLAN.md), [assignment compliance](docs/phase-00/ASSIGNMENT_COMPLIANCE.md) and relevant content and privacy documents before changing a feature or baseline.\n\nPhase 00 covers requirements, planning and privacy. Phase 01 covers design and UML. Phase 02 covers frontend implementation. Phase 03 covers localization and polish. Phase 04 covers testing, security and agentic review. Phase 05 covers deployment and hosted verification. Phase 06 covers documentation and submission. Work only within the requested phase. Before frontend work, read the [design review packet](docs/phase-01/DESIGN_REVIEW_PACKET.md), [architecture](docs/design/ARCHITECTURE.md), [content model](docs/design/CONTENT_MODEL.md) and [design traceability matrix](docs/design/DESIGN_TRACEABILITY.md). Record real teacher feedback in the [checkpoint register](docs/planning/TEACHER_CHECKPOINTS.md) and resulting changes in the [change log](docs/planning/CHANGE_LOG.md).\n\n## Architecture and conventions\n\n- Plan for a static HTTPS site on a free InfinityFree subdomain. Keep content separate from presentation. Backend services, databases, SSR, authentication, registration, processing forms, analytics and paid infrastructure are out of scope.\n- Use the implemented React, TypeScript, Vite, Tailwind CSS, i18next and react-i18next foundation. CSS and native controls handle motion and icons. Use LocalStorage only for approved non-sensitive preferences. Use Mermaid for editable UML, OpenAI Codex for the initial prototype and engineering, and GitHub for source history. The owner approved the switch from Bolt.new. Teacher confirmation of the platform indication is pending.\n- Use descriptive names, typed props and data, focused components, semantic HTML and consistent formatting. Reuse existing components where practical. Record versions, commands and license information once the code exists. Follow the [README commands](README.md) for type checking, smoke tests and local builds. Run the release gate against approved data only.\n- Aim for WCAG 2.2 AA. Provide meaningful landmarks and headings, keyboard operation, visible focus, contrast, descriptive links and appropriate image alternatives. Honor reduced motion and test at 320 CSS pixels.\n- Use locale codes `en`, `ru` and `kk`, UTF-8, matching translation keys and an updated HTML `lang`. Localize labels, errors, titles and available metadata. Keep the visitor in the same page or section when switching. Confirm meaning and glyphs with owner or language reviewers.\n\n## Testing, privacy and evidence\n\n- Follow the [traceability matrix](docs/requirements/TRACEABILITY_MATRIX.md). Use Vitest, React Testing Library, Playwright and axe-core where suitable, plus manual keyboard, device, language and hosted checks. Include at least one other person in manual testing. Record actual output, defects, fixes and retests. Keep unexecuted tests as `NOT_RUN`.\n- Publish only verified, owner-approved content. Secure permission for any information about others. Keep grades, student IDs, addresses, phone numbers, private documents, credentials and unapproved contact details out of Git, generated assets, shared prompts and the site. Exclude confidential recruitment material. Check staged files, asset metadata, destination links and releases. Use a public GitHub identity and an approved public or noreply commit email when publishing.\n- Preserve exact prompts and complete responses for real exchanges as described in the [AI use register](docs/ai-evidence/AI_USE_REGISTER.md). Save the initial generation prompt and first usable output separately. Protect raw evidence, confirm findings independently and record the owner’s own evaluations. Fabricated claims, approvals, test results and AI records are prohibited.\n- Inspect Git status first. Preserve existing unrelated changes and licenses. Use a phase branch, stage only relevant files, make meaningful commits and open a review PR against `main` when asked. Approval and merge are owner decisions.\n\n## Acceptance\n\nComplete the requested phase deliverables and verify them against their criteria. A release needs all approved required content in three languages, keyboard and responsive usability, a successful static build, working HTTPS and assets, executed and traceable tests, actual review evidence and the required submission files. Keep optional features clearly identified. Record unresolved items and current evidence without inferring approval or success.\n\n## December 4 official template\n\nEditable application code and its npm lockfile now live under frontend/. Root npm scripts forward development, typecheck and browser commands. Root src/ is reserved for validated static upload files. Use npm run build for production promotion. The official schemas and browser markers are documented in [the update](docs/phase-03/COMPLIANCE_UPDATE.md). Keep submission identifiers only in required metadata and repository references. Preserve the original generation tag and historical AI records.\n\n</INSTRUCTIONS>\n<environment_context>\n  <cwd>[REDACTED_LOCAL_PATH]</cwd>\n  <shell>zsh</shell>\n  <current_date>2026-12-05</current_date>\n  <timezone>Asia/Almaty</timezone>\n  <filesystem><workspace_roots><root>[REDACTED_LOCAL_PATH]</root></workspace_roots><permission_profile type=\"disabled\"><file_system type=\"unrestricted\" /></permission_profile></filesystem>\n</environment_context>"
]
````

## Complete response

Actual visible parent commentary at archive time follows. Tool traffic is represented by hashed verification evidence; hidden reasoning is excluded. The complete independent response and clarification follow separately. A final delivery copy is explicitly labeled below for comparison with the actual visible chat on receipt.

````text
Прочитаю задание Phase 04.4 и проверю текущую ветку. Затем проведу ревью в указанном формате, сохраняя различие между подтверждёнными выводами, выполненными проверками и оставшимися блокерами релиза.


---

Отдельный агент проверяет неизменённый кандидат. Уже подтверждён пропуск в покрытии: после Tab через последний пункт мобильного меню фокус переходит на кнопку под всё ещё открытой панелью. До исправлений сохраню полный исходный вывод ревью отдельно от решений и повторных проверок.


---

Исходное независимое ревью уже сохранено отдельным коммитом. Сейчас воспроизвожу замечания на тестовых данных; затем исправлю подтверждённые проблемы и повторю проверки готового статического сайта.


---

Проверка подтвердила проблему с закрытием меню и сбой валидатора на обычном PNG. Остальные замечания касаются допустимых будущих данных и устаревшей документации. Предложение сузить модель учебных записей отклонено: сохраню поддержку завершённых предметов и исправлю их отображение.


---

Новые проверки теперь проходят в Chrome и WebKit: меню закрывается при выходе фокуса, завершённые учебные записи отображаются, невозможные даты отклоняются. Проверка PNG также проходит и продолжает обнаруживать запрещённые идентификаторы в тексте и метаданных. Запущен полный регресс; контент, переводы и оформление сохранены.


---

Полный регресс выявил побочный эффект первого исправления: в WebKit щелчок по ссылке иногда снимает фокус с кнопки без указания следующего элемента, и меню закрывается до перехода. Уточняю обработчик этого события и добавляю проверку смешанного сценария «клавиатура → мышь». Все прежние проверки сохранены.


---

Уточнённое исправление сохраняет и переход по щелчку, и закрытие меню при Tab. Чистая установка уже воспроизвела производственную сборку. Завершаю регресс и таблицу решений; отсутствие физических устройств, участника ручного теста и размещённого HTTPS-сайта останется явно отмечено.


---

Полный прогон после исправления WebKit прошёл: 88 сценариев без ошибок. Финальная проверка сейчас выполняется на сборке с очищенным CSS; затем проверю production-версию отдельно. Таблица уже содержит четыре принятых предложения, одно скорректированное и два отклонённых с сохранёнными исходными формулировками.


---

Финальная сборка прошла 88/88 сценариев Chrome/WebKit и 30/30 проверок production-версии. Axe не нашёл нарушений в 30 состояниях; шесть неполных проверок контраста за открытым меню сохранены в отчёте. Выполняю новые замеры Lighthouse именно для этого кандидата — прежний результат Phase 04.2 остаётся историческим.


---

Новые замеры Lighthouse дали медиану 100 и LCP 0,903 с; первый запуск был медленнее и также сохранён. Финальные проверки схем, исходников и истории проходят. Осталось зафиксировать доказательства и документацию и отправить коммиты в ветку; размещение и merge в эту фазу не входят.


---

Продолжаю завершение Phase 04.4: проверю подготовленные изменения, зафиксирую документацию и отправлю коммиты в ветку. Код и тесты уже проверены; merge и deployment остаются для следующей фазы.


````

### Complete original independent response

Preserved before application corrections in7e9df43. Untouched private SHA-256: 8deecdec5760388d8052c2499feae7d383a284053da597215f932100845b77bc. The public review file only normalizes trailing line whitespace.

````text
Independent review of HEAD `893e551a6db3752a15ff41a4165bdbc5c568672a`, with application baseline `9d7af98`. Git status was clean before and after review. Application and script files match the stated application baseline; README has subsequent documentation updates.

I found **one reproduced defect affecting current visitors**, several confirmed gaps affecting supported future content, and documentation improvements. I made no file changes, installed nothing, ran no build or test runner, and contacted no external service.

### IR-044-01 — Expanded compact navigation obscures keyboard focus

**Classification:** Confirmed current defect.
**Severity / priority:** Medium / P1: fix before release.
**Location:** `frontend/src/components/SiteHeader.tsx:32`, `:103`; `frontend/src/styles/site.css:82`.
**Requirements:** FR-02, NFR-02, AC-14.

The menu closes on Escape, an outside pointer action, navigation activation and rendered-mode changes. It does not close when keyboard focus leaves it.

**Actual reproduction:** I served the existing production `src/` through an ephemeral localhost server without rebuilding, then used installed Chrome through Playwright at 375 × 900:

1. Focus the Menu button and press Space.
2. Press Tab ten times to reach its final Privacy link.
3. Press Tab again.

The focused element becomes the Hero’s **View projects** anchor, while the menu remains expanded. Recorded bounds were:

- Focused anchor: x `18.75–356.25`, y `363.33–410.33`.
- Menu panel: x `18.75–356.25`, y `76.80–531.58`.
- `elementFromPoint()` at the focused anchor’s center returned the menu’s Achievements link.

The focused control is completely behind the overlay. This is inconsistent with the project’s visible-focus target and is relevant to WCAG 2.2 AA focus-not-obscured behavior.

**Improvement:** Close the disclosure when focus leaves its intended scope, without moving focus or trapping Tab. A disclosure-local boundary provides more predictable dismissal; a header-wide boundary would allow movement among header controls while retaining the panel.

**Verification:** Traverse beyond the last menu link using native Tab, and leave backwards using Shift+Tab. Verify that focus remains on the next intended control, the panel closes, Escape still restores trigger focus, and internal movement does not close it. Cover Chrome and the established native WebKit keyboard path.

**Trade-off:** A small focus-boundary handler adds lifecycle behavior, but no dependency or modal machinery is needed. The existing tests in `frontend/tests/debugging.spec.ts:63` exercise internal traversal and activation, stopping before this boundary.

### IR-044-02 — A valid completed learning record silently disappears

**Classification:** Confirmed supported-data defect; absent from current approved records.
**Severity / priority:** Medium / P2.
**Location:** `frontend/src/sections/BackgroundSections.tsx:33`; `frontend/src/content/model.ts:60`; `frontend/src/content/validation.ts:104`.
**Requirements:** FR-04, NFR-07; content-model contract.

`LearningEntry.status` explicitly permits `completed`, but `Learning()` renders only `learning-area` and `current`.

**Evidence:** In a read-only, in-memory probe, changing the first existing learning record’s status to `completed` still produced `validateContent(..., true) === []`. That record cannot match either renderer group and disappears. Current production records contain no `completed` entry, so the six current entries are unaffected.

**Improvement:** Support all permitted statuses, with a localized completed group shown only when populated. Alternatively, deliberately narrow the public model and editing contract if completed entries are no longer supported; silently discarding accepted data is the problematic behavior.

**Verification:** Use an isolated content fixture with one entry of each status. Confirm each appears once, with accurate status labels and no empty groups. Preserve the current six-entry output.

**Trade-off:** Supporting the existing contract needs a small grouping change and translations. Narrowing it reduces capability and would require an explicit documentation decision.

### IR-044-03 — Submission validation cannot read approved raster assets

**Classification:** Confirmed conditional validation defect; current public directory contains text assets only.
**Severity / priority:** Medium / P2.
**Location:** `scripts/validate-submission.py:87`; related contract `docs/implementation/CONTENT_EDITING_GUIDE.md:6`.
**Requirements:** NFR-05, NFR-07; approved-media workflow.

The validator applies `read_text(encoding="utf-8")` to every file under `frontend/src/` and `frontend/public/`. The documented workflow permits PNG, JPEG, WebP and AVIF assets under `frontend/public/media/`.

A standard PNG begins with byte `0x89`, which is invalid at the start of UTF-8 text. An approved PNG therefore causes an uncaught `UnicodeDecodeError` before the checker can complete.

**Evidence:** Applying the same UTF-8 operation to an existing repository PNG reproduced `UnicodeDecodeError`, byte `0x89`, offset `0`. No asset was copied into `frontend/public/`.

**Improvement:** Separate textual identifier checks from binary asset checks. Scan appropriate raw byte representations for identifiers where useful, and handle supported image metadata/content through the asset-review workflow. Do not merely decode with `errors="ignore"` and present that as a complete privacy inspection.

**Verification:** Exercise the checker with a valid image fixture, a text file containing a prohibited submission identifier, and an image fixture requiring metadata review. It should accept supported binary input and retain clear privacy failures.

**Trade-off:** Binary media needs a different inspection path. Text decoding alone cannot establish that an image is publication-safe.

### IR-044-04 — Declared portrait and project-media references never render

**Classification:** Confirmed dormant capability gap; no current image is missing.
**Severity / priority:** Low / P2 if preserving the documented media contract; otherwise explicitly defer.
**Location:** `frontend/src/sections/ProfessionalSections.tsx:15`, `:45`; `frontend/src/components/PortfolioUi.tsx:44`; `frontend/src/content/model.ts:22`, `:34`.
**Requirements:** FR-14, NFR-07; `docs/design/CONTENT_MODEL.md:28`.

The model and validator support `Profile.portraitId` and `Project.mediaId`. `MediaFrame` implements a failure fallback, but no section imports or renders it. Adding an approved, valid media reference therefore passes validation and produces no image.

**Improvement:** If these remain supported fields, resolve their assets and render `MediaFrame` conditionally. Keep the present text-only presentation when references are absent. If images are deliberately deferred, document that limitation rather than describing the component as an exercised feature.

**Verification:** An isolated fixture should show an approved image with the proper informative or decorative alternative. Aborting its request should remove the image while retaining the title, description and links.

**Trade-off:** Integrating dormant optional imagery expands rendering coverage. It need not add images or change the currently approved appearance. The existing favicon-failure case at `frontend/tests/acceptance.spec.ts:245` does **not** execute `MediaFrame.onError`.

### IR-044-05 — Invalid calendar dates can display as different dates

**Classification:** Confirmed conditional correctness defect; current education dates are years only.
**Severity / priority:** Low / P3.
**Location:** `frontend/src/components/PortfolioUi.tsx:63`; `frontend/src/content/validation.ts:14`.
**Requirements:** Verified-date content contract, NFR-07.

`VerifiedDate` checks date syntax and whether `Date` is NaN. JavaScript normalizes some impossible dates instead of rejecting them.

**Evidence:** The same construction used by the component turns `2026-02-31T00:00:00Z` into `2026-03-03T00:00:00.000Z`. The component would show a March date while retaining `dateTime="2026-02-31"`. Content validation does not check dates.

**Improvement:** Use a shared strict year/full-date check, including a round-trip calendar comparison, and reject invalid dates at the content gate. Keep the existing explicit UTC formatting for valid dates.

**Verification:** Include valid leap day, invalid leap day, April 31, invalid month, valid year-only input and normal full dates.

**Trade-off:** A small shared validator is sufficient; a date library would be unnecessary for this limited contract.

### IR-044-06 — Current editing and limitation documents contradict the candidate

**Classification:** Confirmed documentation issue.
**Severity / priority:** Low / P3.
**Location:** `docs/implementation/CONTENT_EDITING_GUIDE.md:7`; `docs/implementation/KNOWN_LIMITATIONS.md:3`; `docs/design/DESIGN_TRACEABILITY.md:3`.
**Requirements:** NFR-07, academic evidence clarity.

Examples:

- The editing guide says GitHub is the current contact and OqyAI uses a public demo; the application has four authorized contacts and links OqyAI to its repository.
- Known limitations says final owner review is pending and root `src/` lacks an entry point; the approval receipt and current production output establish otherwise.
- Design traceability states the other 22 tests remain NOT_RUN, despite the current matrix and test plan recording later executions.

**Improvement:** Update documents intended as current guidance, or clearly label retained snapshots as historical and point to the authoritative current record. Preserve immutable historical evidence and original observations.

**Verification:** Compare the current guidance with public data, the publication receipt, latest verification report and actual output layout.

**Trade-off:** Updating every historical document would create unnecessary churn. A clear snapshot label and current-reference link is often enough.

### IR-044-07 — Optional “use system theme” recovery

**Classification:** Optional enhancement, not a defect or release blocker.
**Priority:** P3 / future consideration.
**Location:** `frontend/src/app/App.tsx:19`, `:101`; `frontend/src/lib/preferences.ts:13`.

Once a visitor selects a theme, there is no interface action to resume following the operating-system preference. Clearing site storage achieves it, but ordinary visitors may not know that.

**Option:** Provide a localized “Use system theme” action if owner feedback establishes a need. It would remove only `portfolio.theme` and clear the in-memory override.

**Verification:** Following reset, system changes should affect the page again; locale storage should remain intact; denied storage should leave the current visit usable.

**Trade-off:** This adds interface and translation work beyond FR-13. The narrow header is already crowded, so adding another header control would be undesirable. Deferring this enhancement is reasonable.

### Security, build and test assessment

The inspected implementation has useful boundaries: local bundled translations, React text rendering, no raw HTML injection, guarded preference access, two preference keys, runtime destination checks, release approval checks and public-asset registration. I found no demonstrated exploitable security defect in these paths. This is not a fresh dependency-vulnerability audit or proof that every repository byte is safe.

The root release script deliberately invalidates prior output before building, consistent with the documented policy. Review/public aliases and review metadata are separated. No backend, authentication, form processing or analytics was found.

The existing browser suite covers meaningful flows, including fragment navigation, localized metadata, denied storage, theme behavior and menu-mode changes. Its principal uncovered current interaction is IR-044-01. Supported-data fixtures would address the conditional gaps above. Passing existing runs does not establish coverage of those cases.

I ran the inspected **read-only** submission checker. It passed: 59 baseline IDs, 30 executed acceptance records, 186 keys per locale and current documentation links. This does not prove the recorded tests were executed correctly or that final release requirements are complete.

### Evidence and release boundaries

Inspected material included AGENTS.md, application modules and locale catalogs, all browser test sources, build/validation/audit/performance scripts, README/LICENSES, requirements and traceability, official-schema documentation, privacy/publication records, existing review registers and the Phase 04.3 report.

I did not inspect the original assignment PDFs or template ZIP directly; conclusions about their requirements rely on the repository’s extracted compliance/schema documentation. I did not rerun the full browser suite, axe, Lighthouse, dependency audit, clean install or production build.

The single new browser reproduction used existing local production files and Chrome only. No Firefox, native Safari, Edge, physical-device, independent-participant or hosted-HTTPS result is claimed. LinkedIn’s previously recorded restriction was not rechecked.

Peer testing, missing browser/device environments, teacher checkpoints/platform clarification, deployment verification and final submission remain separate outstanding work. Review suggestions require independent verification and real owner decisions; this review assigns no accepted, corrected or rejected decisions.
````

### Complete actual reviewer clarification

````text
Yes. **IR-044-02 clarification:** I withdraw the model-narrowing alternative because it conflicts with this project’s explicit preservation constraint. Retain support for `completed`, `current` and `learning-area`.

Render a completed group only when populated, using the existing localized `learning.status.completed` label. Preserve the existing group labels and ordering for the current six records.

Proportionate verification: add an isolated rendering fixture containing a completed entry and confirm it appears exactly once with the existing label in each locale. Confirm the approved four previous-topic and two current-course records retain their order and appearance, with no empty completed group. No production-content changes or new dependencies are needed.

````

### Final response prepared for delivery

This exact delivery copy is prepared before the final commit/push. Compare with the actual final chat after receipt; it does not claim a human evaluation or an already-observed future action.

````text
Фаза 04.4 завершена, изменения запушены в `test/phase-04-quality`.

Отдельный агент выполнил независимое ревью. Исходный вывод сохранён до исправлений в `7e9df43`. Проверены семь предложений: **4 Accepted, 1 Corrected, 2 Rejected**. [Таблица решений]([REDACTED_LOCAL_PATH]) и [полный отчёт]([REDACTED_LOCAL_PATH]) содержат причины, проверки и ограничения.

Исправлены закрытие меню при выходе фокуса, отображение завершённых учебных записей, проверка календарных дат и обработка бинарных файлов валидатором. Обновлена текущая документация. Утверждённые тексты, переводы и оформление сохранены.

Результаты финального кандидата `c60187c`:

- Chrome/WebKit: **88/88**, production: **30/30**, проверки Python: **4/4**.
- Проверки шаблона: **3/3 на движок**; axe: **0 нарушений в 30 состояниях**, шесть неполных проверок контраста документированы.
- npm audit: **0 уязвимостей**; ограниченный аудит исходников и истории — без находок.
- Новый Lighthouse: медиана **100**, LCP **0,903 с**. Более медленный первый запуск сохранён в отчёте.
- Production-сборка успешна; пять файлов воспроизводятся из чистого checkout.

Приёмка остаётся **17 PASS / 6 PENDING из 23**, критерии — **16 PASS / 3 PENDING из 19**. [AI exchange-06]([REDACTED_LOCAL_PATH]) заполнен: все шесть обязательных категорий представлены реальными обменами. Оценка результата владельцем остаётся отдельным незавершённым пунктом.

[Передача в Phase 05]([REDACTED_LOCAL_PATH]) содержит контрольные суммы, загрузку в `htdocs` и план интеграции PR #4. Далее нужны разрешение на merge, реальный участник ручного теста, недостающие устройства/браузеры, подтверждения преподавателя и размещение с HTTPS-проверками. LinkedIn HTTP 999 остаётся ограничением.

Коммиты: ревью `7e9df43`, код `c60187c`, доказательства `aa51dce`.

Merge, deployment и тег `v1.0` не выполнялись.

````

## Output used

Original independent findings/provenance, official4Accepted/1Corrected/2Rejected decisions, focused navigation/content/checker fixes, current production/static evidence and deployment handoff.

## Problems found

IR-044-01: expanded menu obscured keyboard focus. IR-044-02: supported completed records vanished. IR-044-03: PNG bytes crashed UTF-8 schema reading. IR-044-04: dormant optional media references never render. IR-044-05: impossible dates normalized. IR-044-06: current guidance stale. IR-044-07: optional theme-reset proposal. The original model-narrowing alternative was challenged and actually withdrawn by the reviewer. The first full corrected run exposed3WebKit pointer regressions; they were fixed without weakening valid tests. A comment produced an unused Tailwind utility; finalCSS restored. A substring artifact probe was corrected to match real fixture copy/keys rather than shared property names.

## Changes made

Disclosure-local dismissal for real focus departure, with null pointer-transition handling; all permitted learning statuses using existing labels and no empty group; shared strict calendar validation; byte-based identifier scanning with separate metadata review; current documentation/snapshot guidance. Model/public data/locales/CSS/dependencies remain unchanged. Optional image integration and theme reset were genuinely rejected/deferred for current scope, with remaining media gap documented.

## Verification sources

[Official decisions](../docs/05_ai_review.md), [complete results and intermediate failures](../docs/phase-04-4/REVIEW_REPORT.md), [original](../docs/phase-04-4/INDEPENDENT_REVIEW_ORIGINAL.md), [clarification](../docs/phase-04-4/REVIEW_CLARIFICATION.md), [actual scenarios](../docs/evidence/phase04-4/review-results.json), [production](../docs/evidence/phase04-4/production-results.json), [checker](../docs/evidence/phase04-4/asset-checker-results.json), [fresh performance](../docs/evidence/phase04-4/performance/summary.json), [source/evidence checksums](../docs/evidence/phase04-4/SHA256SUMS.txt), [handoff](../docs/phase-04-4/DEPLOYMENT_HANDOFF.md).

## Owner evaluation

Historical status at Phase 04.4 delivery: PENDING actual owner evaluation of this engineering/review output. Routine technical decisions are delegated in the actual prompt; they are not invented owner observations. Existing explicit EN/RU/KK publication approval persists. No separate native-speaker, independent-human usability, teacher, unavailable browser/physical-device or hosted observation is fabricated. Allsixmandatory activity categories now have genuine separate exchanges; final academic evaluations/handoff remain.

### Actual Phase 05 owner evaluation

On December 5, 2026 the owner explicitly approved the completed engineering work and accepted the 4 Accepted / 1 Corrected / 2 Rejected review decisions. [Actual authorization/evaluation receipt](../docs/phase-05/OWNER_APPROVAL.md). This dated update changes the evaluation status; the historical exact prompt, independent original and actual response blocks above remain unchanged. It is not teacher approval or independent peer testing.
