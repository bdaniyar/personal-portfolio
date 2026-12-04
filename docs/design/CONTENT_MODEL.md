# Structured content model

These field contracts began in Phase 01 and now describe the implemented TypeScript data. The actual types in frontend/src/content/model.ts are authoritative. Keep only public, verified records in the build inputs. Use immutable kebab-case IDs that describe a record and work across locales. Reserve well-known section IDs and derive a project anchor as `project-<id>`. Record evidence, approvals and rejected copy in private owner storage.

## Field contracts

`TextKey` refers to a non-empty string in every locale. An ID ending in `Id` refers to another published record of that type. Optional fields are absent by default. `date` is a verified ISO year or date when the owner wants to share it.

| Type | Required fields | Optional fields and behavior |
| --- | --- | --- |
| Profile | `id`, `displayNameKey`, `titleKey`, `introductionKey`, `aboutKey`, `studySummaryKey`, `focusKeys[]` | `wordmarkKey` falls back to the display name. `portraitId` uses no portrait when absent. |
| Project | `id`, `titleKey`, `summaryKey`, `purposeKey`, `contributionKey`, `technologyIds[]` | `status` uses an approved value from `active`, `archived`, `prototype`, `implemented`, `working` or `private` with a localized label. Withhold it if unconfirmed. `mediaId`, `repositoryLinkId`, `demoLinkId` and `highlightKeys[]` can each be absent. |
| Technology | `id`, `name` | Translate only if the owner has approved a meaningful localized form. Product names normally remain unchanged. |
| Skill | `id`, `category`, one of `nameKey` or `technologyId` | `summaryKey`, `projectIds[]`. Six categories are languages, backend, data, infrastructure, testing and AI. Hide categories without approved entries. |
| Education | `id`, `kind`, `institutionKey` | `majorKey` required for KBTU, `startDate`, `endDate`, `summaryKey`. The published list requires a KBTU entry and the previous high school, using verified names. |
| Learning entry | `id`, `titleKey`, `descriptionKey`, `practicalKnowledgeKeys[]`, `status` (completed, current or learning-area) | `projectId`. The December 4 update permits verified previously studied topics and explicitly current courses. |
| Achievement | `id`, `titleKey`, `descriptionKey` | `date`, `awardTextKey`, `publicLinkId`. Only approved text for certificates. Keep scans private. |
| Activity | `id`, `kind`, `titleKey`, `descriptionKey` | `roleKey`, `resultKey`, `date`, `publicLinkId`, `achievementId` (validated certificate reference). Verify event details and contributor permission where applicable. |
| Interest | `id`, `kind` (personal or professional), `titleKey` | `descriptionKey`. Keep at least one approved hobby for release. |
| Future plan | `id`, `kind` (career or learning), `descriptionKey` | `titleKey`. Phrase goals as future plans. |
| Professional link | `id`, `kind`, `labelKey`, `href` | `contextKey` when a link needs a more specific accessible name; `detailKey` for the displayed username or address. Kinds include Telegram. Use approved HTTPS destinations or an approved professional `mailto:` address. Contact needs at least one working approved destination. |
| Media asset | `id`, local imported asset, `width`, `height`, `purpose` (informative or decorative) | `altKey` required for informative media, empty alternative for decorative media. `captionKey`, `creditKey` where useful or required. Track source, license and permissions in the inventory. |

## Approval, validation and fallback

- The owner supplies and approves the value of each public field. Associate its record ID with evidence in the private content checklist. Build inputs hold only the approved subset, including translations. Avoid a browser-side “private” flag that would ship confidential records in JavaScript.
- Verify unique IDs, existing cross-references, allowed external URLs and complete non-empty locale keys. Validate required coverage for Home, About, Education, verified selected Learning, Skills, Projects, Achievements and Activities, Hobbies and Plans, Contact and Privacy. Validate required navigation and metadata separately. See the [content inventory](../content/CONTENT_INVENTORY.md) for pending records.
- Render an optional field only when its data and referenced record are available. Hide an empty image slot or replace a failed project image with a text-first card. A missing optional link or date removes that control or date. Required fields and sections block the production build or release check until resolved.
- Development fixtures may use obvious generic placeholders with no invented identity, facts or live destinations. Keep them isolated from production inputs. The release check rejects empty and placeholder values. The [locale design](LOCALIZATION_ARCHITECTURE.md) controls missing translation recovery.

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.

## Phase 03.1 display selection

Six selected learning records are shown, grouped by study status. Participation and certificate records remain distinct but are joined once per event by achievementId. Four authorized contacts use detailKey and approved destinations. The owner explicitly approved current EN/RU/KK publication in Phase 04.2. approvedLocales now lists all three languages; fixture, data and asset validation remain enforced. [Receipt](../content/PUBLICATION_APPROVAL.md).
