# Component map

| File | Responsibility |
| --- | --- |
| [main and app](../../frontend/src/app/App.tsx) | Mount the layout, initialize preferences, apply localization and manage scroll and navigation focus. |
| [SiteHeader](../../frontend/src/components/SiteHeader.tsx) | Render the wordmark, pressed-state language buttons, action-based Sun/Moon theme control and wide or compact section disclosure. |
| [Professional sections](../../frontend/src/sections/ProfessionalSections.tsx) | Render Hero, About, equal-width project cards, and skill groups with optional project evidence links. |
| [Background sections](../../frontend/src/sections/BackgroundSections.tsx) | Render Education, Learning, Achievements and Activities, Interests and Plans, Contact, the compact privacy block within the footer. |
| [Shared UI](../../frontend/src/components/PortfolioUi.tsx) | Render section headings, technology labels, approved links, safe media and verified optional dates. |
| [Visuals](../../frontend/src/components/Visuals.tsx) | Render original meaningful UI symbols, with no abstract illustration. |
| [Content model](../../frontend/src/content/model.ts) | Define the profile, project, skills, education, learning, achievement, activity, interest, plan, link and media fields. |
| [Published data](../../frontend/src/content/public-data.ts) and [review data](../../frontend/src/content/review-data.ts) | Hold owner-authorized facts and an isolated review notice. Vite chooses the source. |
| [Localization](../../frontend/src/i18n/index.ts) | Use bundled catalogs and set the browser language, title and description. |
| [Navigation](../../frontend/src/lib/navigation.ts) and [preferences](../../frontend/src/lib/preferences.ts) | Resolve stable anchors, calculate the visible section and guard access to the two preference keys. |
| [Styles](../../frontend/src/styles/site.css) | Apply the palette, layout and interaction states. Tailwind supports utility composition. |
| [Vite configuration](../../frontend/vite.config.ts) and [validation](../../frontend/src/content/validation.ts) | Validate the data set, separate review and release outputs, and check approved public files. |

The section order and responsibilities follow the [design specification](../design/COMPONENT_SPECIFICATION.md). Several small section components share files by topic.
