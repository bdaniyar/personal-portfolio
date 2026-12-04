# Editing owner content

1. Verify facts, rights and public destinations. The [current source register](../content/PHASE_03_SOURCE_REGISTER.md) records the owner’s December 4 authorization. Use the [remaining review list](../content/OWNER_INPUT_REQUIRED.md), rather than the historical Phase 02 input list.
2. Edit approved records in [public-data.ts](../../frontend/src/content/public-data.ts). Keep descriptive unique IDs and valid technology, project, media and link references. Approval of facts is distinct from final language review.
3. Keep matching non-empty keys in all three locale files under frontend/src/i18n/locales/. Preserve exact EN/RU/KK names, course status and source-backed contributions. Update the [consolidated content preview](../content/OWNER_REVIEW_DRAFT.md) when wording changes.
4. Use verified dates only. Optional approved images belong under frontend/public/media/, with dimensions, source rights and an informative translated alternative where needed. Omit unavailable optional fields. Never ship private evidence or a private repository URL.
5. Use approved HTTPS destinations. GitHub is the current professional contact. OqyAI uses its public demo; StudyHub has no outbound link. Recheck destinations before launch.
6. Run npm run dev or npm run build:review to view the complete real content with its review notice. The notice and fallback keys are isolated under frontend/src/content/review/. The fixture-free local inspection command is npm --prefix frontend run dev -- --mode content; this does not confer release approval.
7. Set approvedLocales only after the owner’s consolidated language review has actually occurred. Then npm run build validates content and promotes deployable files to root src/. Failed checks first invalidate old root output. frontend/dist-review/ stays local; InfinityFree eventually receives the validated contents of root src/.

The [content model](../design/CONTENT_MODEL.md) and actual TypeScript types define required fields. No optional photograph, email or LinkedIn profile is needed.
