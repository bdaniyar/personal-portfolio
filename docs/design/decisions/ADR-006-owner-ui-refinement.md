# ADR-006 — Refine the portfolio from owner usability feedback

Status: Implemented under the owner’s Phase 03.1 instructions. Teacher feedback remains pending. The owner subsequently approved current EN/RU/KK publication in Phase 04.2; no separate native-speaker review is claimed.

Context: The owner inspected the local portfolio and found the green palette, abstract illustrations, long project text, repeated event content and split heading columns distracting. The request also authorizes four professional contacts and the newly public personal OqyAI repository.

Decision: Use neutral light and dark surfaces with a blue accent, a typography-led hero and full-width headings. Present projects as a 2×2 grid, skills as six cards, six selected learning entries with grouped study status, two joined event cards and four interest/plan cards. Move the short visible privacy statement into the footer. Use action-based theme labels and matching Sun/Moon symbols.

Keep the existing runtime, stable anchors, exact teacher markers, original requirement IDs, typed data, safe destination checks, preferences, static build and final approval gate. Use original inline UI symbols; add no third-party icon library or image request. Explicitly register the already distributed runtime license notice in the release asset allowlist.

Trade-offs: Short summaries expose less technical detail at a glance; public repositories and the detailed content inventory preserve evidence. A selected learning portfolio is easier to scan without claiming course completion. Explicit event-to-certificate references keep the academic distinction while removing visible duplicates. System fonts still vary across devices.

This supersedes the green accent, split hero and unequal featured layout in ADR-005, while preserving the original artifacts and Git history. It does not approve teacher checkpoints, count as independent peer testing, or authorize deployment.

Related requirements: FR-01–FR-14; NFR-01, NFR-02, NFR-03, NFR-05, NFR-06, NFR-07, NFR-09, NFR-11 and NFR-12. [Actual regression and visual evidence](../../phase-03-1/VERIFICATION_RESULTS.md).
