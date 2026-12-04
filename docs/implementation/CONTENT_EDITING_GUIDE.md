# Editing owner content

1. Confirm the facts, rights and public destinations with the owner. Record approvals and supporting material outside Git. [Phase 03 input checklist](../phase-02/OWNER_INPUT_CHECKLIST.md)
2. Add approved records in [public-data.ts](../../frontend/src/content/public-data.ts). Use descriptive kebab-case IDs. Reference existing technology, project, media and link IDs. Set a record’s `approval` to `approved` only after review.
3. Add each referenced text key to [English](../../frontend/src/i18n/locales/en.json), [Russian](../../frontend/src/i18n/locales/ru.json) and [Kazakh](../../frontend/src/i18n/locales/kk.json). Catalogs use flat dotted keys such as `content.projects.example.title`. Keep one non-empty translation for every key in all three files. Update the title and description as appropriate.
4. Use verified dates in YYYY or YYYY-MM-DD format. If using a photo or screenshot, add an approved raster image under `public/media/` and register its local path, dimensions and role. Informative images need translated alt text. Keep raw images, identifiers and proof of permission private.
5. Use HTTPS for approved public destinations and `mailto:` only for an approved professional address. Add at least one approved contact ID. Recheck every destination after launch.
6. Run `npm run dev -- --mode content` to preview the approved data as it is entered. This loopback mode has no fixture text and can show empty sections while the data is incomplete. Use regular `npm run dev` or `npm run build:review` to review the complete neutral example.
7. Enter all three locale codes in `approvedLocales` after the owner reviews the translations. Run `npm run build` to check the complete approved data set. A failing gate lists missing or invalid inputs.

The [content model](../design/CONTENT_MODEL.md) explains required and optional fields. Fixture copy lives in `src/content/review/` and belongs only to local review builds. Keep `dist-review/` local. The future host receives the contents of `dist/` after production verification.
