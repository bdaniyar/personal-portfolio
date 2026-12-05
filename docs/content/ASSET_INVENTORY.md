# Asset inventory

Phase 01 adds editable design illustrations, wireframes and diagrams. The portfolio assets below are candidates or explicit exclusions. Before using an asset, record the exact file or version, creator, rights holder, source, license or written permission, any required credit, approved public destination, and localized alt text or decorative status. Record private permissions outside Git.

| ID | Asset type and purpose | Source | Creator or rights holder | Proposed license or permission | Approval and handling |
| --- | --- | --- | --- | --- | --- |
| AS-01 | Optional portrait | OWNER_INPUT_REQUIRED | Owner and photographer, if different | Written rights and consent required | Not selected. Use only after approval, remove location and camera metadata, and keep originals private. |
| AS-02 | Navigation and interface icons | Original SVG or text controls. Lucide React is optional. | Portfolio design or selected icon contributors | Original design or ISC and applicable MIT notices from upstream Lucide | Original icons used in design only. Production package selection is pending. Provide localized accessible names for icon-only controls and hide decorative icons from assistive technology. |
| AS-03 | Illustrations or background art | No source selected | To be identified if used | Document original authorship or license | Deferred. Default to simple styling. |
| AS-04 | Fonts | System font stack selected for the design. | Platform vendor or selected typeface author | System fonts need no redistribution. Verify license before self-hosting any selected font. | No font files shipped. Check Kazakh and Cyrillic glyphs and fallbacks on the product. |
| AS-05 | Certificate images or scans | Private owner records, if any | Issuer and owner | No redistribution planned | Omitted. Use approved factual achievement summaries only. |
| AS-06 | Project screenshots or diagrams | Owner-created from approved projects | Owner and any relevant project contributors | Confirm rights, third-party UI terms and consent where applicable | Not selected. Remove secrets, user data and identifying details. |
| AS-07 | University, event or employer brand assets | No source selected | Relevant organization | Verify permission or brand terms before reuse | Omitted by default. Institution and event names can appear as approved text. |
| AS-08 | Reference site visuals and copied components | PDF examples and external frameworks | Original authors and framework contributors | Reference images excluded. Record licenses for retained code and components when used. | Use examples for design research and create an original layout. |

## Phase 01 resources

| ID | Resource and source | License or rights | Intended use and attribution | Verification and status |
| --- | --- | --- | --- | --- |
| AS-09 | [Original line illustration and controls](../design/concepts/desktop.svg), with a [mobile example](../design/concepts/mobile.svg) | Created for this project. No third-party asset source or project license assumed. | Decorative concept art and simple theme icon. Preserve project ownership and confirm reuse in the site during Phase 02. | Used in design SVGs. Phase 02 adapted the linework and icons into original React SVGs. |
| AS-10 | [Mermaid](https://github.com/mermaid-js/mermaid/blob/develop/LICENSE) and [PlantUML](https://plantuml.com/license) | Mermaid MIT. Preinstalled PlantUML 1.2026.3 build identifies itself as the GPL source distribution. | Render project-authored diagram sources. Retain notices if redistributing tool code. Only diagram source and output are included here. | Mermaid 11.12.2 browser bundle used from a temporary directory. PlantUML available locally. No site dependency. |
| AS-11 | [Original favicon](../../frontend/public/favicon.svg) | Created for this project | Local site icon using the original wordmark mark. No third-party source or credit. | Implemented in Phase 02. |

The upstream license files below were reviewed for the principal planned packages. Phase 02 versions and usage are recorded in the [implementation overview](../implementation/IMPLEMENTATION_OVERVIEW.md). Review the selected distribution and transitive dependencies before release. Retain required notices for redistributed files and include actual license information in the source hand-in.

| Package and upstream source | License | Use and intended attribution | Status |
| --- | --- | --- | --- |
| [React and React DOM](https://github.com/react/react/blob/main/LICENSE) | MIT | Render the UI. Retain copyright and license notices. | Planned |
| [TypeScript](https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt) | Apache-2.0 | Type-check content and components. Retain license and any required notices if redistributed. | Planned build tool |
| [Vite](https://github.com/vitejs/vite/blob/main/LICENSE) | MIT | Build the static application. Retain distributed notices. | Planned build tool |
| [Tailwind CSS and Vite integration](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE) | MIT | Implement layout and token utilities. Retain distributed notices. | Planned. Check integration version when selected. |
| [i18next](https://github.com/i18next/i18next/blob/master/LICENSE) and [react-i18next](https://github.com/i18next/react-i18next/blob/master/LICENSE) | MIT | Resolve catalog entries and update React. Retain copyright and license notices. | Planned |
| [Lucide React](https://github.com/lucide-icons/lucide/blob/main/LICENSE) | ISC, with MIT for listed Feather-derived icons | Optional accessible icons. Retain applicable notices for selected icons. | Optional. Package and icons unselected. |
| [Vitest](https://github.com/vitest-dev/vitest/blob/main/LICENSE) and [React Testing Library](https://github.com/testing-library/react-testing-library/blob/main/LICENSE) | MIT | Test utilities and interactions in development. Retain notices if redistributed. | Planned test tools |
| [Playwright](https://github.com/microsoft/playwright/blob/main/LICENSE) | Apache-2.0 | Browser tests outside the deployed bundle. Retain required license and notices if redistributed. | Planned test tool |
| [axe-core](https://github.com/dequelabs/axe-core/blob/develop/LICENSE) | MPL-2.0 | Accessibility scans in development. Keep the license and comply with applicable file-level notices if redistributed. | Planned test tool |

## Phase 03 current asset record

The [root licenses table](../../LICENSES.md) records installed packages and original assets. The site distributes the actual license notices for its six runtime libraries. No photo, certificate scan, third-party icon package or downloadable font is used. Historical planned entries above are not claims of installed dependencies.

## Phase 03.1 asset update

Abstract circuit art is removed from runtime code and styles. Original inline hotel, code, book, community, award, service and Sun/Moon symbols replace it. Service names and explicit destination labels identify each contact; no third-party logo file or icon package is copied. Historical SVG concepts and initial screenshots are preserved as evidence. No dependency or font source changed.

The current favicon is an original neutral BD monogram. The old green circuit favicon remains only in historical source/evidence.
