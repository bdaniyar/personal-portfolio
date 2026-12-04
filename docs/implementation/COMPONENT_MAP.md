# Component map

| File | Responsibility |
| --- | --- |
| [main and app](../../src/app/App.tsx) | Mount the layout, initialize preferences, apply localization and manage scroll and navigation focus. |
| [SiteHeader](../../src/components/SiteHeader.tsx) | Render the wordmark, labeled native language select, theme toggle and wide or compact section disclosure. |
| [Professional sections](../../src/sections/ProfessionalSections.tsx) | Render Hero, About, featured and supporting project cards, and skill groups with optional project evidence links. |
| [Background sections](../../src/sections/BackgroundSections.tsx) | Render Education, Learning, Achievements and Activities, Interests and Plans, Contact, Privacy and the footer. |
| [Shared UI](../../src/components/PortfolioUi.tsx) | Render section headings, technology labels, approved links, safe media and verified optional dates. |
| [Visuals](../../src/components/Visuals.tsx) | Render original decorative circuit art and icons. |
| [Content model](../../src/content/model.ts) | Define the profile, project, skills, education, learning, achievement, activity, interest, plan, link and media fields. |
| [Published data](../../src/content/public-data.ts) and [review data](../../src/content/review-data.ts) | Hold separate approved input and neutral fixtures. Vite chooses the source. |
| [Localization](../../src/i18n/index.ts) | Use bundled catalogs and set the browser language, title and description. |
| [Navigation](../../src/lib/navigation.ts) and [preferences](../../src/lib/preferences.ts) | Resolve stable anchors, calculate the visible section and guard access to the two preference keys. |
| [Styles](../../src/styles/site.css) | Apply the palette, layout and interaction states. Tailwind supports utility composition. |
| [Vite configuration](../../vite.config.ts) and [validation](../../src/content/validation.ts) | Validate the data set, separate review and release outputs, and check approved public files. |

The section order and responsibilities follow the [design specification](../design/COMPONENT_SPECIFICATION.md). Several small section components share files by topic.
