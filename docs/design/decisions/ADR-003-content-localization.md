# ADR-003 · Separate approved content from translation resources

**Status:** Proposed for design review.

**Context:** Some public profile data is still missing. The site needs equivalent content and meaning in English, Russian and Kazakh.

**Alternatives considered:** Inline text and repeated section markup, three complete copies of each record, or one set of typed records linked to locale keys.

**Decision and rationale:** Use stable typed records for non-language fields and i18next resources for translated text. Bundle the three locales and validate keys, required content and links before release. English is the complete startup fallback.

**Benefits:** One layout for all locales. Approved links and relationships stay consistent. Owner facts can be added later without component redesign.

**Disadvantages and trade-offs:** The key structure and release validator need maintenance. Bundling every locale adds some initial data size, while switching works without loading resources from a server.

**Risks:** Missing keys, mixed-language pages or approval evidence entering public data. Block incomplete release data, preserve a complete locale at runtime and keep approval records private.

**Related requirements:** FR-01, FR-03, FR-04, FR-05, FR-06, FR-07, FR-08, FR-09, FR-10, FR-11, FR-14, NFR-06, NFR-07, NFR-09, NFR-12.

**Verification strategy:** Walk through the content contracts and inventory. Use TC-02 through TC-09 where applicable, TC-15, TC-19, TC-20, TC-22 and TC-23 during implementation and review.
