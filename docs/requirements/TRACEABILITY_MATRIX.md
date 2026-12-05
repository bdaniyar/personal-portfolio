# Requirements traceability matrix

Component names follow the [design traceability](../design/DESIGN_TRACEABILITY.md). All 59 baseline IDs remain unchanged and all 19 criteria are mapped. Phase 05 retains **16/19 executed local criterion results: 16 PASS, 0 FAIL, 3 PENDING**. The prior AC-14 FAIL remains a historical CSV record; its actual latest retest is T-24 PASS. The owner approved EN/RU/KK publication; local PASS does not establish hosted release readiness. Full case counts differ because several criteria share one TC-04 execution, while pending composite cases have useful narrower subchecks. [Actual adjudication](../phase-05/INTEGRATION_AND_VERIFICATION.md), [plan](../testing/TEST_PLAN.md) and [official mapping](../testing/OFFICIAL_TEST_MAPPING.md).

| Requirement IDs | Story | Criterion | Planned implementation area | Planned test IDs | Verification method | Current local status | Actual evidence / missing scope |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FR-01 | US-01 | AC-01 | Hero and LanguageControls | TC-02 | Desktop smoke and content inspection | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-03 | US-01 | AC-02 | Education and Timeline | TC-03 | Approved fact comparison in three locales | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-04 | US-02 | AC-03 | Learning | TC-04 | Owner content comparison | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-07 | US-02 | AC-04 | Achievements | TC-04 | Content and supporting evidence review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-05, FR-06 | US-03 | AC-05 | Skills, SkillGroup, Projects and ProjectCard | TC-05 | Manual comparison and link review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-06, NFR-05, NFR-06, NFR-12 | US-03 | AC-06 | ProjectCard, ProfessionalLink and build inputs | TC-06, TC-19, TC-23 | Link check and source, license and privacy audit | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-08 | US-04 | AC-07 | Interests | TC-04 | Three-language content review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-09, FR-10, NFR-05, NFR-06 | US-05 | AC-08 | Contact, Privacy, SiteFooter and ProfessionalLink | TC-06, TC-21, TC-23 | Link, hosted and privacy checks | PENDING | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-02, FR-11, NFR-01 | US-06 | AC-09 | SiteHeader, SectionNav and responsive layout | TC-01, TC-02, TC-11 | Navigation and viewport checks | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-11, NFR-09 | US-07 | AC-10 | LanguageSelect, locale resources and document metadata | TC-09, TC-22 | Browser assertions and language review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-11, NFR-09 | US-08 | AC-11 | LanguageSelect, locale resources and document metadata | TC-08, TC-22 | Browser assertions and language review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-11, NFR-09 | US-09 | AC-12 | LanguageSelect, locale resources and document metadata | TC-07, TC-22 | Browser assertions and language review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-12 | US-08 | AC-13 | Preference helper and locale initialization | TC-10 / T-13 | Reload and revisit | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-02, NFR-02 | US-10 | AC-14 | App landmarks, SiteHeader and SectionNav | TC-01, TC-12 | Automated and manual accessibility review | PASS · native platform keyboard / T-24 | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| NFR-11 | US-11 | AC-15 | Motion styles and system preference | TC-14 | Emulated preference and visual review | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-13, NFR-02 | US-12 | AC-16 | ThemeToggle, preference helper and theme tokens | TC-12, TC-13 | Keyboard, contrast and persistence | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| FR-12, FR-14, NFR-09 | US-13 | AC-17 | Preference helper, locale recovery and MediaFrame | TC-15 | Controlled storage and media failure | PASS · local candidate | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| NFR-03, NFR-04 | US-06 | AC-18 | Mobile layout, static assets and Phase 04 peer review | TC-16, TC-17 | Performance runs and peer observation | PENDING | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
| NFR-05, NFR-07, NFR-08, NFR-10 | US-14 | AC-19 | Static build, Git release and InfinityFree deployment | TC-18, TC-19, TC-20, TC-21 | Browser matrix, review, clean build and hosted smoke | PENDING | [Phase 05](../phase-05/INTEGRATION_AND_VERIFICATION.md) |
