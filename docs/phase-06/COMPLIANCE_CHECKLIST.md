# Final submission checklist

Course sources inspected: original 54-page Lesson 14 assignment (T1–T8 on pp. 17–35 and hand-in on pp. 43–53), updated four-page TSIS #01 Submission Guide and official ZIP template. The updated guide controls repository paths, browser markers, schemas, Forms and the deadline. No later TSIS announcement was found among the local assignment files reviewed. The guide locates the form in the Teams assignment. The deadline is **December 6, 2026 at 23:59, UTC+5**.

| Requirement | Status | Evidence |
| --- | --- | --- |
| T1. Scope, 8+ FRs, 6+ NFRs, 6+ stories, Given/When/Then criteria and at least two iterations | Ready | [59 stable records](../requirements.csv), [scope](../01_requirements.md), [backlog](../planning/PRODUCT_BACKLOG.md), [iterations](../planning/ITERATION_PLAN.md) |
| T2. Three-language inventory, permissions, classification, ethical risks and professional contact | Ready | [Content and privacy](../02_content_privacy.md), [asset ownership](../content/ASSET_INVENTORY.md), [licenses](../../LICENSES.md) |
| T3. Sitemap, desktop/mobile wireframes, editable sequence and component models, architecture and two trade-offs | Ready | [Design and trade-offs](../03_design.md), [sitemap](../diagrams/sitemap.mmd), [sequence](../diagrams/sequence.mmd), [components](../diagrams/components.puml) |
| T4. Original AI generation, source and first usable output, inspected implementation and dependencies | Ready with private evidence handoff | [Initial evidence](../evidence/initial/README.md), [README](../../README.md), [AGENTS](../../AGENTS.md), original tag at dce9d3427d8a82069e1234a7e3356178fdd9f0ef |
| T5. Complete KK/RU/EN, metadata, UTF-8, mobile layout and accessible controls | Verified | Three owner-approved catalogs, 186 keys each. Hosted layout and glyph evidence, [official browser markers](../phase-03/COMPLIANCE_UPDATE.md) and [hosted results](../phase-05/HOSTED_VERIFICATION.md). |
| T6. At least 12 tests, all 19 criterion IDs covered, tested release and independent manual session | Executed coverage complete. Composite criteria tracked below. | [Executed CSV](../tests.csv), [traceability](../requirements/TRACEABILITY_MATRIX.md), [manual receipt](MANUAL_ACCEPTANCE.md). Processing forms and authentication are outside the portfolio scope. Contact links and control recovery are verified. |
| T7. Six genuine exchanges, verified review decisions, record of AI use and student evaluation | Six activity types and decisions recorded. Some individual evaluations and the raw evidence channel are open. | [AI evidence PDF](../../submission/03_AI_Evidence.pdf), [AI register](../ai-evidence/AI_USE_REGISTER.md), [review decisions](../05_ai_review.md). Four accepted, one corrected, two rejected. |
| T8. Hosted InfinityFree upload, release identity, post-upload verification, screenshots, reflection and demonstration | Engineering and package ready for review. Tag and Forms outstanding. | [Live site](https://bdaniyar.freedev.app/), [launch evidence](../06_deployment.md), [reflection](../07_reflection.md), [Demo.txt](../../submission/04_Demo.txt). |
| Five supervision checkpoints | Engineering evidence prepared. Teacher observations remain pending. | [Checkpoint evidence](../08_checkpoints.md), [register](../planning/TEACHER_CHECKPOINTS.md) |
| Public repository, exact JSON/CSV headers, UTF-8, no credentials in recorded scans | Verified | [Public repository](https://github.com/bdaniyar/tsis01-24B031718), [metadata](../../submission.json), [verification](../evidence/phase06/verification.json) |
| Five mandatory files with exact case and extensions | Ready for review | [Report](../../submission/01_Report.pdf), [Source](../../submission/02_Source.txt), [AI evidence](../../submission/03_AI_Evidence.pdf), [Demo](../../submission/04_Demo.txt), [PowerPoint](../../submission/05_presentation.pptx) |

The case plan has **23 PASS of 23**. Criteria have **17 PASS and 2 PENDING of 19**. T-18 and T-19 cover executed subchecks for AC-18 and AC-19. Open criterion evidence is described in the [manual acceptance record](MANUAL_ACCEPTANCE.md). The updated guide specifies the exact five files and a 400–600-word reflection. Neither supplied course PDF specifies a numeric report page limit or a fixed slide count.

## Release and Microsoft Forms

The deployed source is `ee6488f0fe0ac4ba5d38f12224630ff5c9531e3e`. The submitted tag must identify the full reviewed package. Record the final candidate from the final PR head. If a normal merge is used and the reviewed tree is identical, the merge commit can identify the full reviewed package. Use the exact reviewed submission commit as the tag target.

```sh
git fetch origin
git show --no-patch <reviewed-full-submission-sha>
git tag v1.0 <reviewed-full-submission-sha>
git push origin refs/tags/v1.0
git rev-parse v1.0^{commit}
git ls-remote origin refs/tags/v1.0
```

| Microsoft Forms field | Value |
| --- | --- |
| Student ID | 24B031718 |
| Full name | Boranov Daniyar |
| Group | Thu, 14 - 17 |
| Website URL | https://bdaniyar.freedev.app/ |
| Repository URL | https://github.com/bdaniyar/tsis01-24B031718 |
| Full 40-character commit SHA of v1.0 | Use the output of `git rev-parse v1.0^{commit}` after creating the reviewed tag. |
| Vibe-coding platform | OpenAI Codex |
| Test login | Leave blank if optional. Site has no authentication. |

The owner reviews the first-person reflection and final package, then submits one Forms response through the Teams assignment. The public Codex project reference and private raw evidence channel require teacher clarification. Ask the teacher to confirm how to report the contact-link scope in any form-testing field that applies. Preserve the original generation tag.
