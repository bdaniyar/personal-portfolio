# Component specification

The tree below is the historical Phase 01 plan for Phase 02. The [current component map](../implementation/COMPONENT_MAP.md) and [ADR-006](decisions/ADR-006-owner-ui-refinement.md) describe implemented Phase 03.1 files and responsibilities.

```text
index.html
src/
  main.tsx
  app/                 # App, document metadata and initial preferences
  components/
    layout/            # SiteHeader and SiteFooter
    navigation/        # SectionNav, LanguageSelect, ThemeToggle
    ui/                # SectionHeading, ProjectCard, SkillGroup, Timeline,
                       # MediaFrame and ProfessionalLink
  sections/            # One file per main section, including Privacy
  content/             # Published data, stable IDs, types and content checks
  i18n/                # i18next setup and locales/en.json, ru.json, kk.json
  lib/                 # Preference and link validation used by the application
  styles/              # Theme tokens, base styles and motion preferences
```

| Component or data | Responsibility | Inputs and dependencies |
| --- | --- | --- |
| `App` | Render the skip link, banner, one main landmark and footer. Coordinate initial locale, preference state and known fragments after mount. | Locale resources, preference helper and ordered section definitions. |
| `SiteHeader`, `SectionNav` | Show wordmark, current section, wide or compact navigation and two preference controls. Manage disclosure and explicit navigation focus. | Stable anchor definitions, localized label keys and current-section state. |
| `LanguageSelect`, `ThemeToggle` | Provide accessible controls and update the current document. | Supported locale or theme values and callbacks from `App`. |
| `Hero`, `About` | Present approved profile data and career focus. Route actions to #projects and #contact. | Profile, translations and optional approved media. |
| `Projects`, `ProjectCard`, `MediaFrame` | Render reusable project cards and safe optional images or links. Replace missing media with a text-first card. | Approved project data, locale text, optional asset references and `ProfessionalLink`. |
| `Skills`, `SkillGroup` | Group approved skills, with links to visible project cards where applicable. | Category keys, skill data and existing project IDs. |
| `Education`, `Timeline` | Present academic entries in semantic order with optional dates. | Education data, localized names and optional approved dates. |
| `Learning` | Present completed learning and associated practical knowledge. | Approved learning data and optional visible project reference. |
| `Achievements` | Present separate lists of achievements and activities. | Approved achievement and activity records, including verified optional results. |
| `Interests` | Present hobbies, professional interests and clearly phrased future plans. | Interest and plan records. |
| `Contact`, `Privacy`, `SiteFooter` | Provide contact links, the localized inline statement and footer anchors. | Published link list, privacy text and optional approved copyright credit. |
| `SectionHeading`, `ProfessionalLink` | Keep headings and focus targets consistent. Render validated destinations with meaningful labels. | Heading ID and localized text, or approved link. |
| i18n and metadata | Look up UI and entry text for one active locale. Update root language, document title and description together. | Bundled JSON and validated locale state. |
| Preference helper | Read and write allowlisted settings and handle blocked storage. | LocalStorage and system theme preference. |

The published content files contain stable IDs, optional relationships and approved non-language values. On render, each section resolves translation keys through i18next and passes text and typed values to its components. Keep document metadata and locale controls bound to the same active locale. Missing optional links or dates remove only those fields. Empty required sections fail the release-content check. See the [content model](CONTENT_MODEL.md), [sequence diagram](../diagrams/sequence.mmd) and [structural UML](../diagrams/components.puml).

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.

## Phase 03.1 current composition

App renders the ten stable anchor destinations; Privacy is now a visible section within SiteFooter. SiteHeader owns the three language buttons and next-theme action. ProfessionalSections renders a typography-led hero, equal project cards and six skill cards. BackgroundSections renders selected coursework grouped by status, two event/certificate cards, interests/plans and four safe contact actions. CircuitArt is removed entirely from current source. The historical component names in the table above are design evidence, not a claim that every planned file was created.
