# Frontend implementation

The Phase 02 foundation now includes the Phase 03.1 owner-feedback refinement. The review build includes Home, About, Projects, Skills, Education, Learning, Achievements and Activities, Interests and Plans, Contact, and Privacy. The wordmark and footer link back to the top. The current section appears in navigation. Every section uses a stable fragment.

| Area | Implementation |
| --- | --- |
| Runtime | React 19.3.1, React DOM 19.3.1, i18next 27.2.10 and react-i18next 18.0.3 |
| Build | TypeScript 5.9.3, Vite 8.4.0, Tailwind CSS and its Vite integration 4.3.5, npm lockfile |
| Browser checks | Playwright 1.65.1 against locally served static review assets |
| Layout | System fonts, neutral blue-accent themes, typography-led hero, equal project grid, six skill cards, six selected subjects and compact disclosures |
| Preferences | EN, RU and KK with localized copy and metadata. Light and dark themes from the system or an explicit choice. Guarded `portfolio.locale` and `portfolio.theme`. |
| Hosting | Vite builds a root `index.html` and local assets. InfinityFree can serve that layout over HTTPS from the subdomain root. |

CSS custom properties follow the [current neutral system](../design/DESIGN_SYSTEM.md). Narrow screens use an icon-only menu trigger with a localized name to leave room for the three language buttons, Sun/Moon theme action and wordmark. At 320 CSS px, the wordmark uses the BD monogram with an accessible Home label. Missing images do not remove card content and optional dates and links render only when present. The review uses native disclosure and focus behavior, with visible keyboard focus and reduced motion support.

Development and review wrap the real owner-authorized content with an isolated review notice. The production alias uses only the public data module. The build gate requires approved records and reviewed translations, and public media paths are checked. Confirmed facts are populated; final consolidated locale review remains unset and blocks the production gate. [Editing guide](CONTENT_EDITING_GUIDE.md) · [Verification results](../phase-03-1/VERIFICATION_RESULTS.md)
