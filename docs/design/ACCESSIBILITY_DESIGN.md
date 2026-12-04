# Accessibility design

WCAG 2.2 AA is the design target. Phase 01 checks color tokens and visually inspects the design assets. Product conformance will need automated scans and manual testing on the actual site. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

| Area | Planned behavior | Existing requirements and tests |
| --- | --- | --- |
| Structure | Use one header, labeled main navigation, one main landmark and a footer. Begin with a visible-on-focus link to main. Use one `h1`, section `h2` headings and item `h3` headings in reading order. | FR-02, NFR-02 · TC-01, TC-12 |
| Focus and keyboard | Use links for navigation, three named buttons for language and a named theme action. Apply a visible 2 px focus outline with spacing. Keep keyboard order aligned with reading order and focus visible beneath the sticky header. | FR-02, FR-11, FR-13, NFR-02 · TC-01, TC-07, TC-08, TC-09, TC-12, TC-13 |
| Disclosure navigation | Use a button with `aria-expanded` and `aria-controls`. Opening leaves focus on the button, so Tab enters the links. Escape closes and returns focus to the trigger. Choosing an anchor closes and focuses the target heading. Non-modal navigation has no focus trap, and hidden links leave the tab order. | FR-02, NFR-02 · TC-01, TC-11, TC-12 |
| Preferences | Use a localized group label and aria-pressed on EN/RU/KK buttons. Name the ordinary theme action by its next effect, with matching Sun/Moon icon and localized title. Keep focus and section on changes. A status message is polite when an explicit change cannot be saved. | FR-11, FR-12, FR-13, NFR-09 · TC-07, TC-08, TC-09, TC-10, TC-13, TC-15 |
| Text, icons and focus colors | Meet 4.5:1 ordinary text, 3:1 large text and 3:1 meaningful UI and focus boundaries in the planned contexts. Use underlined links, visible selected states, and label icons when they stand alone. | NFR-02 · TC-12, TC-13 |
| Media | Give meaningful photos or screenshots alternatives in each language. Set decorative image alt text to empty or hide inline decoration from assistive technology. Text remains usable if an image fails. | FR-14, NFR-02 · TC-12, TC-15 |
| Reflow and touch | Use relative text sizes, fluid gaps, wrapping grid tracks and a single content column at compact widths. Meet a project target of 44 × 44 CSS px for standalone controls, with clear spacing. Test 200% text sizing and 400% desktop zoom at a 1280 px viewport, equivalent to 320 CSS px for reflow. | NFR-01, NFR-02, NFR-08 · TC-02, TC-11, TC-12, TC-18 |
| Language | Set document `lang` to the active locale and use UTF-8. Preserve headings, link labels and reading order in all languages, including long Russian and Kazakh strings. | FR-11, NFR-09 · TC-07, TC-08, TC-09, TC-21, TC-22 |
| Motion | Follow `prefers-reduced-motion: reduce`. Turn off non-essential transitions and use immediate section movement. Keep state feedback visible. | NFR-11 · TC-14 |

The [design system](DESIGN_SYSTEM.md) records initial contrast results. Phase 04 adds axe scans for representative browser states, manual keyboard and focus checks, a VoiceOver or equivalent smoke check, text zoom and a peer task session. Phase 05 repeats the essential checks on the hosted release. TC-10 has a local PASS; the remaining full acceptance criteria are pending. Focused Phase 03.1 regressions do not replace the complete audit.

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.
