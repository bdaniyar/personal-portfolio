# Requirements traceability matrix

Component names follow the planned Phase 01 [design traceability matrix](../design/DESIGN_TRACEABILITY.md). Every acceptance criterion from the [user stories](USER_STORIES.md) has planned verification from the [test plan](../testing/TEST_PLAN.md). Every [baseline requirement](REQUIREMENTS.md) is traced. Most evidence locations are planned private folders. AC-13 has an actual Phase 03 local PASS record; the remaining complete acceptance criteria are NOT_RUN. Final production acceptance is pending.

| Requirement IDs | Story | Criterion | Planned implementation area | Planned test IDs | Verification method | Status | Planned evidence location |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FR-01 | US-01 | AC-01 | Hero and LanguageControls | TC-02 | Desktop smoke and content inspection | NOT_RUN | `phase-04/TC-02/` |
| FR-03 | US-01 | AC-02 | Education and Timeline | TC-03 | Approved fact comparison in three locales | NOT_RUN | `phase-04/TC-03/` |
| FR-04 | US-02 | AC-03 | Learning | TC-04 | Owner content comparison | NOT_RUN | `phase-04/TC-04/` |
| FR-07 | US-02 | AC-04 | Achievements | TC-04 | Content and supporting evidence review | NOT_RUN | `phase-04/TC-04/` |
| FR-05, FR-06 | US-03 | AC-05 | Skills, SkillGroup, Projects and ProjectCard | TC-05 | Manual comparison and link review | NOT_RUN | `phase-04/TC-05/` |
| FR-06, NFR-05, NFR-06, NFR-12 | US-03 | AC-06 | ProjectCard, ProfessionalLink and build inputs | TC-06, TC-19, TC-23 | Link check and source, license and privacy audit | NOT_RUN | `phase-04/TC-06/`, `phase-04/TC-19/`, `phase-04/TC-23/` |
| FR-08 | US-04 | AC-07 | Interests | TC-04 | Three-language content review | NOT_RUN | `phase-04/TC-04/` |
| FR-09, FR-10, NFR-05, NFR-06 | US-05 | AC-08 | Contact, Privacy, SiteFooter and ProfessionalLink | TC-06, TC-21, TC-23 | Link, hosted and privacy checks | NOT_RUN | `phase-04/TC-06/`, `phase-05/TC-21/`, `phase-05/TC-23/` |
| FR-02, FR-11, NFR-01 | US-06 | AC-09 | SiteHeader, SectionNav and responsive layout | TC-01, TC-02, TC-11 | Navigation and viewport checks | NOT_RUN | `phase-04/TC-01/`, `phase-04/TC-02/`, `phase-04/TC-11/` |
| FR-11, NFR-09 | US-07 | AC-10 | LanguageSelect, locale resources and document metadata | TC-09, TC-22 | Browser assertions and language review | NOT_RUN | `phase-04/TC-09/`, `phase-04/TC-22/` |
| FR-11, NFR-09 | US-08 | AC-11 | LanguageSelect, locale resources and document metadata | TC-08, TC-22 | Browser assertions and language review | NOT_RUN | `phase-04/TC-08/`, `phase-04/TC-22/` |
| FR-11, NFR-09 | US-09 | AC-12 | LanguageSelect, locale resources and document metadata | TC-07, TC-22 | Browser assertions and language review | NOT_RUN | `phase-04/TC-07/`, `phase-04/TC-22/` |
| FR-12 | US-08 | AC-13 | Preference helper and locale initialization | TC-10 / T-13 | Reload and revisit | PASS · local review | [Phase 03](../phase-03/VERIFICATION_RESULTS.md) |
| FR-02, NFR-02 | US-10 | AC-14 | App landmarks, SiteHeader and SectionNav | TC-01, TC-12 | Automated and manual accessibility review | NOT_RUN | `phase-04/TC-01/`, `phase-04/TC-12/` |
| NFR-11 | US-11 | AC-15 | Motion styles and system preference | TC-14 | Emulated preference and visual review | NOT_RUN | `phase-04/TC-14/` |
| FR-13, NFR-02 | US-12 | AC-16 | ThemeToggle, preference helper and theme tokens | TC-12, TC-13 | Keyboard, contrast and persistence | NOT_RUN | `phase-04/TC-12/`, `phase-04/TC-13/` |
| FR-12, FR-14, NFR-09 | US-13 | AC-17 | Preference helper, locale recovery and MediaFrame | TC-15 | Controlled storage and media failure | NOT_RUN | `phase-04/TC-15/` |
| NFR-03, NFR-04 | US-06 | AC-18 | Mobile layout, static assets and Phase 04 peer review | TC-16, TC-17 | Performance runs and peer observation | NOT_RUN | `phase-04/TC-16/`, `phase-04/TC-17/` |
| NFR-05, NFR-07, NFR-08, NFR-10 | US-14 | AC-19 | Static build, Git release and InfinityFree deployment | TC-18, TC-19, TC-20, TC-21 | Browser matrix, review, clean build and hosted smoke | NOT_RUN | `phase-04/TC-18/`, `phase-04/TC-19/`, `phase-04/TC-20/`, `phase-05/TC-21/` |
