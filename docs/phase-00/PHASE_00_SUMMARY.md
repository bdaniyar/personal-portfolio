# Phase 00 summary

**Ready for owner and teacher review.** Phase 00 established the requirements, plan and privacy rules for an original, static, three-language portfolio. The approved publication inputs and teacher feedback are pending. The frontend, UML, product test execution and deployment belong to later phases.

## Baseline

| Item | Count or status |
| --- | --- |
| Functional and non-functional requirements | 14 functional and 12 non-functional |
| User stories and Given / When / Then criteria | 14 stories, 19 criteria |
| Planned tests | 23, all NOT_RUN |
| Iterations and planned phases | 2 iterations across all 7 phases |
| Content and assets | 19 content records across English, Russian and Kazakh. 8 asset records. |
| Privacy and ethical risks | 14 recorded risks |
| Teacher supervision | 5 checkpoints, all PENDING |
| Assignment compliance | All 8 TSIS tasks mapped to verified PDF pages |
| AI evidence | 1 real planning exchange registered. Exact prompt retained privately. Owner evaluation pending. |

## Verification

- macOS PDFKit loaded all 54 assignment pages. Text extraction and slide review confirmed tasks, boundaries, the supervision sequence, submission format and deadline.
- Unauthenticated GitHub API and README reads confirmed the owner’s GitHub profile and two candidate project repositories. See the [content inventory](../content/CONTENT_INVENTORY.md).
- A one-off Python document check validated Markdown table shapes, unique IDs, cross-references, complete criterion-to-test coverage, all required document paths, local Markdown links and expected verification statuses. The privacy check inspected proposed tracked text for credential patterns and withheld identifiers.
- `cmp` confirmed the retained prompt matches the attachment byte for byte. `shasum -a 256` and `git check-ignore -v` confirmed its receipt and ignored location.
- `git diff --cached --check` checked staged whitespace, and `git diff --cached --name-only` verified that the changes are limited to documentation and ignore rules. These checks apply to Phase 00 documents. Product verification is tracked separately in the [test plan](../testing/TEST_PLAN.md).

## Review needed

The [owner checklist](../content/OWNER_INPUT_REQUIRED.md) tracks display name, exact KBTU major, previous high school, completed learning, achievements, activities, hobbies, goals, approved professional contacts and permitted project claims and media. The draft translations and privacy statement need review. The teacher still needs to review the requirements and confirm how form-test applicability is recorded for a link-only site. The exact prompt includes material withheld from public sharing. Keep the raw exchange private and confirm the evidence handoff.

Phase 01 can use this baseline for design after owner review and CP-01. The proposed iteration dates depend on actual feedback and content approval. Start with the [checkpoints](../planning/TEACHER_CHECKPOINTS.md) and [assignment compliance matrix](ASSIGNMENT_COMPLIANCE.md).
