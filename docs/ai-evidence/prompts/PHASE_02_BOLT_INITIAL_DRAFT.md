# Phase 02 · Draft initial Bolt.new prompt

**Draft for owner review.** This text has not been submitted to Bolt.new. Copy only the prompt below when Phase 02 is authorized, and save the exact text actually submitted.

## Prompt

Build the first usable version of an original portfolio for a KBTU student interested in Python backend development, reliable APIs, databases and AI integration. The audience includes backend internship and junior-role recruiters, technical hiring managers, teachers and students. Design it as a professional portfolio, with project evidence close to the introduction.

### Architecture and deliverable

- Use React, TypeScript, Vite and Tailwind CSS. Use locally bundled i18next and react-i18next resources for English, Russian and Kazakh. Keep a small CSS token stylesheet and use native links, select and button controls. Use system fonts and plain text or a few original line icons. Use CSS for short transitions.
- Build one frontend-only page at `/` with semantic sections and stable fragment IDs. Keep dependencies small. Scope excludes React Router, a backend, databases, accounts, registration, dashboards, server rendering, server-side contact forms, external APIs, remote fonts, analytics, tracking and paid services. Keep credentials and API keys outside the project.
- Create a root `index.html` with UTF-8, viewport, default English title and description, and language declaration. Vite must create static files in `dist/` for a free InfinityFree HTTPS subdomain, using `/` as the base path. Import local assets with Vite and preserve its output layout. The hosted site must work without Node.js, route rewrites or external asset requests.
- Suggested files are `src/main.tsx`, `src/app/`, `src/components/{layout,navigation,ui}/`, `src/sections/`, `src/content/`, `src/i18n/locales/{en,ru,kk}.json`, `src/lib/` and `src/styles/`. Keep the structure simple. Include clear local development and build commands for the actual generated files. Keep existing assignment and Git evidence files if working in an existing repository.

### Sections and components

| Region | Content |
| --- | --- |
| Header | Wordmark linked to Home, section navigation, EN/RU/KK native select, dark theme toggle and an accessible Menu disclosure on compact widths. At 1280 CSS px and wider, show primary links to Projects, Skills, Education and Contact, plus a Sections disclosure for the other anchors. |
| `#home` | Approved display name, backend direction, concise introduction, a primary View projects anchor and a secondary Contact anchor. Optional original abstract line illustration. |
| `#about` | Personal introduction, backend focus, interests and university studies. |
| `#projects` | Reusable ProjectCard showing title, summary, purpose, contribution and stack. Support optional approved status, screenshot, technical highlights, repository and demo links. Use `#project-<id>` for skill evidence. Omit optional elements when absent. |
| `#skills` | Approved categories for languages, frameworks, databases, caching and background processing, DevOps and tools, testing and AI integration. Use evidence links where available. Skill percentages are outside scope. |
| `#education` | KBTU, exact major and previous high school in an education timeline. Verified dates are optional. |
| `#learning` | Completed subjects or learning entries, accurate descriptions, practical knowledge and optional related projects. |
| `#achievements` | Separate lists for approved achievements and activities or hackathons. Include verified optional awards as text. |
| `#interests` | Hobbies, professional interests and explicit future study or career plans. |
| `#contact`, `#privacy`, footer | Approved professional links such as GitHub, optional LinkedIn and optional approved professional email. Short localized privacy statement in the main page. Footer links to Privacy and Home, with optional approved copyright text. |

### Content model and publication

Use typed records with immutable kebab-case IDs. Define Profile, Project, Technology, Skill, Education, LearningEntry, Achievement, Activity, Interest, FuturePlan, ProfessionalLink and MediaAsset. Keep reusable data such as technology IDs, approved URLs, assets and valid dates outside the locale files. Resolve translated text through keys such as `nav.projects`, `sections.education.heading`, `projects.<id>.contribution`, `privacy.statement`, `errors.preferencesNotSaved` and `meta.title`. Make cards and the timeline usable without optional media, dates and links. Use meaningful media alternatives or treat the image as decorative.

No personal facts or authorization are provided by this prompt. Do not invent identity, major, school, subjects, grades, dates, awards, roles, employment, work availability, project outcomes, statistics, links, achievements, hobby details or portrait. Keep temporary unnamed development fixtures clearly labeled and isolated from the production bundle. Do not add private drafts, recruitment material, identifiers, certificates, personal contact details, tokens or third-party information. Reject required public sections with empty or unapproved content in a release check. A development preview is allowed with placeholders. A production release needs real approved data in all three languages.

### Visual direction and layout

Use an original editorial design with warm paper or dark charcoal, green links and accents, strong system typography, thin borders, plain text labels and generous spacing. Put a larger project beside a supporting card on desktop, with a simple stacked layout on mobile. Show education as a minimal vertical timeline. Avoid stock hero graphics, copied interfaces, fictional portraits, ornamental badges, fake terminals and noisy page effects.

- Light tokens: page `#F5F4EF`, surface `#EEEDE6`, elevated `#FFFEFA`, text `#182521`, secondary `#365049`, muted `#495B54`, accent/link `#236047`, accent hover `#194D38`, accent active `#143E2E`, on-accent `#FFFFFF`, border `#D0D7CF`, control border `#677870`, focus `#005B73`.
- Dark tokens: page `#141C1A`, surface `#1B2723`, elevated `#23332D`, text `#F2F5F1`, secondary `#CDD9D2`, muted `#A8B9AE`, accent/link `#9DE0B7`, accent hover `#C0F0CD`, accent active `#7CCEA0`, on-accent `#14251C`, border `#405349`, control border `#788D80`, focus `#F0CE81`.
- Status colors are light/dark `#226042`/`#A3DFAD` for success, `#775017`/`#F1CA84` for warning and `#9A3935`/`#FFB1A6` for error when needed. State cues also use text or symbols.
- Use a 1200 px maximum main width, a 64-character reading measure, an 8 px base spacing rhythm, 1 px borders, 8 px control radii and 12 px card radii. Set body to 1 rem with 1.6 line height. Set fluid H1 to 2.5–4.5 rem and H2 to 1.875–3 rem. Use a system stack with Segoe UI, Noto Sans and Arial fallbacks.
- Support 320, 390, 768, 1024 and 1440 CSS px. Use 16 px gutters at 320, 20 px at 390 and 24–48 px on wider screens. Stack hero actions and cards below 640 px. Use two columns only when content fits. At 1024 px and above consider a split hero. Change from compact Menu to wide navigation at 1280 px. Allow all controls, titles and links to wrap.

### Interactions and accessibility

- English (`en`) is default. Prefer a valid saved value from `en`, `ru`, `kk` only. Localize essential section text, controls, accessible names, errors and metadata with complete matching keys. Keep the current fragment and selector focus on change. Capture the current section and align it without a history or focus change if the translated layout moves it out of view. Update HTML language, document title and meta description for the active locale. Keep static English metadata for initial HTML. An unexpectedly incomplete locale keeps the current complete language, with a localized status. A release check rejects missing and empty keys.
- Use a native select with visible options “EN · English”, “RU · Русский” and “KK · Қазақша”. Test readable Kazakh characters `Ә Ғ Қ Ң Ө Ұ Ү Һ І ә ғ қ ң ө ұ ү һ і` and Cyrillic. Use UTF-8 and avoid fixed heights for localized text.
- Use `portfolio.locale` for locale and `portfolio.theme` for `light` or `dark`. Read and write with guarded access and allowlists. Missing theme follows the system, or light if unavailable. On explicit change, apply the choice in memory and then try to store it. Keep navigation and preferences usable when storage is blocked. Use an accessible toggle with a localized stable name and pressed state.
- Use semantic landmarks, a skip link, one H1, logical heading levels, focus-visible outlines and labeled controls. Mark the current anchor with `aria-current="location"`. Offset anchors under the sticky header. Resolve a known initial fragment after mount and focus target headings after explicit navigation. Compact Menu uses a disclosure button with `aria-expanded` and `aria-controls`. Tab reaches visible links, Escape closes and returns focus, and choosing a link closes and focuses the heading.
- Target WCAG 2.2 AA. Use 4.5:1 ordinary text contrast, 3:1 for large text and meaningful UI boundaries, and 44 × 44 CSS px standalone controls. Keep reflow at 320 CSS px, support 200% text size and 400% zoom, and respect `prefers-reduced-motion` by disabling non-essential transitions and smooth scroll. Use 120–180 ms transitions in ordinary use.

### Privacy and completion checks

Use only approved HTTPS links or an approved professional mailto address. Use the same tab by default. For a deliberate new tab, disclose it and add `rel="noopener noreferrer"`. Keep a failed optional image from breaking an entire card. Embed no tracking or outbound requests from normal browsing. Mention in the privacy statement that only language and theme may be saved on this browser and the host may process technical request information. Explain that external services have their own privacy practices.

Check that the build works without secrets or private data. Demonstrate keyboard navigation, mobile Menu behavior, every anchor, switching and restoring all three locales, language metadata, both themes, invalid and blocked preferences, missing optional media and layout at 320 and 1440 CSS px. Record actual commands and outcomes, and identify remaining owner inputs. Leave hosting and release submission for their later phases.

## Phase 02 evidence capture

Save the exact submitted prompt and complete initial response. Preserve the first usable output, original source snapshot and first-generation screenshots before engineering changes. Record the actual tool and visible model, date, owner evaluation and subsequent engineering improvements with verification. Follow the [AI-use register](../AI_USE_REGISTER.md) for private storage.
