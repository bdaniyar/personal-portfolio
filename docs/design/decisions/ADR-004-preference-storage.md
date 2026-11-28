# ADR-004 · Persist two browser preferences

**Status:** Proposed for design review.

**Context:** Visitors may want a selected locale or theme to survive a later visit. Browser settings can block or clear storage.

**Alternatives considered:** LocalStorage across visits, session-only state, or cookies that are sent with requests.

**Decision and rationale:** Allowlist the two values stored in `portfolio.locale` and `portfolio.theme`. Apply the in-memory choice before a guarded write. Use English and the system theme or light for missing or invalid fields. The stored values are relevant only within one browser origin.

**Benefits:** Preferences return on the same browser. App-written data stays small and is excluded from HTTP requests.

**Disadvantages and trade-offs:** Preferences may be cleared, may fail to persist and do not sync across origins or devices. Session-only state is simpler and loses the selection on later visits. Cookies add request data and provide no benefit here.

**Risks:** A storage exception or invalid value can prevent initialization if unchecked. Guard storage access and keep the app usable in memory. Verify the privacy statement against the final behavior.

**Related requirements:** FR-10, FR-11, FR-12, FR-13, FR-14, NFR-05, NFR-06, NFR-09.

**Verification strategy:** Review the sequence and storage contract. Use TC-07, TC-08, TC-09, TC-10, TC-13, TC-15 and TC-23 on the candidate.
