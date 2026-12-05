# Static portfolio architecture

The portfolio will use one HTML document, one React application and stable section anchors. The host serves files over HTTPS. The browser renders the portfolio using bundled content and translations, and only approved outbound links leave the page. The [information architecture](INFORMATION_ARCHITECTURE.md) defines the anchors, and the [component diagram](../diagrams/components.puml) shows the file, browser and external boundaries.

## Build and hosting

| Area | Planned design |
| --- | --- |
| Entry | `frontend/index.html` declares UTF-8, responsive viewport, `lang="en"`, initial English title and description, and a mount point. A locally bundled entry mounts React and applies supported preferences. |
| Build | Vite runs in the development or build environment. Review builds go to `frontend/dist-review/`. The root release command validates and promotes static output to `src/`, which contains `index.html` and versioned assets for JavaScript, CSS and imported media. Preserve the generated directory structure. |
| Asset paths | Use Vite imports for component images and CSS URLs. Use a small `public/` only for stable files such as a favicon when needed. Set Vite’s base to `/` for a dedicated subdomain served from its root. Verify the base with built asset requests in preview and on the host. |
| Hosting | Upload the **contents** of root `src/` into the InfinityFree subdomain’s web root through File Manager or FTP. Keep source, private records and environment files outside that directory. Serve the site and resources through HTTPS. |
| Navigation | URLs use stable fragments such as `/#projects`. The browser sends the root request without the fragment. After React mounts, resolve a known initial fragment so direct links and reloads work. The architecture uses no route rewrite rules. |
| Release | Later phases will reproduce the build from a clean checkout, check the hosted document and every asset and locale, and retain a Git release tag or source archive. |

Node.js is a build tool. The host only needs a static file server. Vite preview is a local verification environment. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html) · [Vite static asset handling](https://vite.dev/guide/assets.html) · [InfinityFree hosting](https://www.infinityfree.com/)

## Dependency decisions

The table records the Phase 01 design decisions. The prototype, actual dependency versions and review commands are recorded in the [Phase 02 overview](../implementation/IMPLEMENTATION_OVERVIEW.md). The [asset and dependency inventory](../content/ASSET_INVENTORY.md) records upstream licenses. Review actual versions and licenses after generation.

| Tool | Decision | Reason |
| --- | --- | --- |
| React and TypeScript | Use | Reusable sections share a small typed data model. Type checking catches missing or mismatched content fields. |
| Vite and Tailwind CSS | Use | Vite produces deployment files. Tailwind supports responsive spacing and layout, with a small token stylesheet for theming and states. Use the matching Vite integration if the selected Tailwind version needs it. |
| i18next and react-i18next | Use | Stable keys and React bindings help keep shared UI, section content and document metadata in sync. Bundle resources locally and omit detector and HTTP backend plugins. |
| LocalStorage, CSS and browser controls | Use native features | Language and theme need two values. Anchors, buttons and CSS handle navigation, settings and motion. |
| Lucide React | Optional | Start with visible text and simple original icons. Reassess if more icons are needed. Import only used icons if adopted. |
| Framer Motion, React Router | Exclude from initial design | CSS covers short transitions. One page with anchors needs no routing package. |
| Vitest and React Testing Library | Planned development tools | Check content, preference fallback and component behavior. Review any DOM environment or peer dependency when adding tests. |
| Playwright and axe-core | Planned development tools | Verify built-site flows and scan accessibility states. Keep manual keyboard, device and translation checks. |

The [component specification](COMPONENT_SPECIFICATION.md) defines the render flow. [ADR-001](decisions/ADR-001-static-frontend.md) and [ADR-002](decisions/ADR-002-navigation.md) document the trade-offs. The [security specification](SECURITY_AND_STORAGE.md) describes release checks and host risks.

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.

## Phase 03.1 presentation update

The [current visual system](DESIGN_SYSTEM.md) and [ADR-006](decisions/ADR-006-owner-ui-refinement.md) replace the original green concept. The runtime boundary is unchanged. The visible privacy region is now inside the footer, retaining its anchor and marker. Six skill categories and six learning entries are typed content; events reference separate certificate records. Telegram is an approved HTTPS professional link type, with email still handled only by the existing mailto validation.
