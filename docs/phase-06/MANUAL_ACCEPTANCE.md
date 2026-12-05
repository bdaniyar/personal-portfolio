# Phase 06 manual acceptance

The owner reported successful manual verification of the hosted portfolio on December 5, 2026 (Asia/Almaty). The date identifies the receipt. The individual execution dates and times were not supplied.

| Case | Owner-reported result | What the report establishes |
| --- | --- | --- |
| TC-11 | PASS. The layout and controls worked correctly on a physical mobile device. | Physical mobile responsive verification, alongside the recorded emulated widths. |
| TC-17 | PASS. An independent human participant tested the website and reported no issues. | An independent manual session took place. Individual task outcomes and the participant’s device were not supplied. |
| TC-18 | PASS. The remaining browser and device compatibility checks succeeded with no reported issues. | The remaining matrix was checked according to the owner. The exact tested combinations and versions were not supplied. |

[Owner’s exact statements](../evidence/phase06/owner-manual-results.json) are the evidence for the three manual rows. They provide no device models, browser versions, participant identities, durations or screenshots. Older automated environment failures remain in the historical results.

## Composite criteria

| Criterion | Verified parts | Status and remaining evidence |
| --- | --- | --- |
| AC-18 | A reproducible static build and three cold local mobile Lighthouse runs met NFR-04 (median 100, LCP 0.901 s). The owner reported an independent session with no issues and a successful physical mobile check. | PENDING. The participant’s completion of the mobile tasks is not explicit in the report. T-18 records only the executed performance subcheck. |
| AC-19 | The archived application is live, five remote hashes match the build, all three language paths pass hosted checks, a clean rebuild reproduces the files, and the owner reports compatibility success. The recorded audit has no unresolved applicable high or critical issue. | PENDING. The criterion explicitly requires the teacher to open the site. T-19 records the build and hosted engineering subcheck. |

All **23 cases** now have a PASS, including three owner-reported results. **17 of 19 full criteria** pass and two remain pending. The official test CSV contains executed results for all 19 criterion IDs, with the scope of T-18 and T-19 stated in their rows. [Case plan](../testing/TEST_PLAN.md) · [Traceability](../requirements/TRACEABILITY_MATRIX.md) · [Official mapping](../testing/OFFICIAL_TEST_MAPPING.md).
