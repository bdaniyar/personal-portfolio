# ADR-001 · Use a static frontend

**Status:** Proposed for design review.

**Context:** The portfolio presents approved public content and uses free HTTPS hosting. Visitors can read and follow links without a personal account.

**Alternatives considered:** A static frontend with bundled data, or a full-stack site with server-side content, accounts and a database.

**Decision and rationale:** Build React, TypeScript, Vite and Tailwind CSS into static files. InfinityFree serves the built files. The project needs development tools and a host, and the site has no server-side application state.

**Benefits:** A short deployment path, a small dependency surface and a reproducible release from Git.

**Disadvantages and trade-offs:** Updating content requires a rebuild and upload. The host controls availability, TLS setup and some response behavior. A backend would make dynamic editing easier, with higher operating cost and more data to protect.

**Risks:** Wrong base paths, a partial upload or blocked host assets. Keep the output layout and test the live URL and assets.

**Related requirements:** NFR-04, NFR-05, NFR-06, NFR-07, NFR-08, NFR-10.

**Verification strategy:** Inspect the component boundary in Phase 01. Use TC-16, TC-18, TC-19, TC-20, TC-21 and TC-23 after implementation.
