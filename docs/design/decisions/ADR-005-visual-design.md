# ADR-005 · Use simple editorial layouts and CSS motion

**Status:** Proposed for design review.

**Context:** The portfolio needs a recognizably professional identity with readable English, Russian and Kazakh content at desktop and mobile widths.

**Alternatives considered:** Illustration-heavy animated layouts, a fully plain text page, or an editorial layout with a restrained palette and reusable cards.

**Decision and rationale:** Use neutral light and dark surfaces, a single green accent, system typography, a featured project grid and an education timeline. Use short CSS transitions and follow the browser’s reduced-motion preference.

**Benefits:** Room for technical details, clear hierarchy, no mandatory font download or motion dependency and usable text-only layouts.

**Disadvantages and trade-offs:** System font appearance varies. A small illustration and limited transitions offer less visual variety, while keeping the text and projects easy to scan.

**Risks:** Long translations or zoom may overfill a row, and one platform may lack specific Kazakh glyphs. Use fluid wrapping, test narrow widths and check glyph fallback on actual devices.

**Related requirements:** FR-01, FR-03, FR-05, FR-06, FR-13, NFR-01, NFR-02, NFR-03, NFR-04, NFR-08, NFR-09, NFR-11, NFR-12.

**Verification strategy:** Render both wireframes and concepts. Check the color-token pairs. Use TC-02, TC-11, TC-12, TC-13, TC-14, TC-16, TC-17, TC-18, TC-21 and TC-22 after implementation.

Phase 03.1 update: the owner’s new direction supersedes the palette, illustration and unequal card layout in this historical proposal. See [ADR-006](ADR-006-owner-ui-refinement.md).
