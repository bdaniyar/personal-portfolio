# ADR-002 · Navigate by section anchors

**Status:** Proposed for design review.

**Context:** A recruiter should move between projects, skills, education and contact quickly. Academic content and settings should remain reachable in all three languages.

**Alternatives considered:** Stable section anchors in one document, or independent routes with a client-side router and refresh handling.

**Decision and rationale:** Use the root document with locale-independent anchors. The wide menu exposes four primary links and a Sections disclosure. The compact disclosure lists all anchors. Use native hrefs and manage focus after deliberate navigation.

**Benefits:** Direct sharing of sections, normal browser history, one global language control and no router or host rewrites.

**Disadvantages and trade-offs:** The page is longer, and each section shares one document title and description. Routes would allow separate page metadata and smaller pages, with more navigation and hosting work.

**Risks:** A sticky header can cover anchors. A stored language can change line heights. Preserve the active section, align targets using the header height and test initial fragment links.

**Related requirements:** FR-02, FR-09, FR-10, FR-11, NFR-01, NFR-02, NFR-03, NFR-08, NFR-10.

**Verification strategy:** Compare the sitemap and wireframes. Use TC-01, TC-02, TC-06, TC-07, TC-08, TC-09, TC-11, TC-12, TC-17, TC-18 and TC-21 on the candidate.
