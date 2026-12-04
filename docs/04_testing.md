# Testing, security and quality

[Current Phase 04.2 results](phase-04-2/VERIFICATION_RESULTS.md) record both fixes, native keyboard investigation, owner approval, production build and exact before/after evidence. All 74 Chrome/WebKit review scenarios pass; all 16 targeted production scenarios pass; no skips. Teacher compatibility is 3/3 in each engine. The original [Phase 04.1 results](phase-04/VERIFICATION_RESULTS.md) and failed execution remain historical.

The [23-case plan](testing/TEST_PLAN.md) now has 17 PASS, 0 FAIL and 6 PENDING. All 19 criteria are mapped; 16 have current local PASS and three remain pending. [tests.csv](tests.csv) retains 27 actual historical/executed records, including the old T-14 FAIL and its successful T-24 retest. The [mapping](testing/OFFICIAL_TEST_MAPPING.md) explains shared/composite scopes; rows and browser scenarios are not independent complete-case counts. All 59 baseline records are unchanged.

Both confirmed interface findings are VERIFIED FIXED in the [defect register](testing/DEFECT_REGISTER.md). Chrome Tab and the native macOS WebKit Option+Tab path were actually tested from initial focus. Native Chrome 200/400% zoom was visually inspected, separately from CSS root-font stress and viewport emulation. No forced application focus workaround was added.

Thirty axe states have zero violations; overlap-related incomplete checks are documented. Three new cold production Lighthouse runs give median 100 and 901.676ms LCP. Dependency/source/history/privacy and actual production artifacts were audited. Clean locked checkout reproduces all five production files exactly. Owner EN/RU/KK publication approval is recorded; no separate native-speaker review is claimed.

Firefox still cannot create/find its profile, LinkedIn returns 999 and actual Safari/Edge/physical phones remain unavailable. [Independent peer testing](testing/PEER_TEST_PROTOCOL.md), hosted HTTPS and final hosted privacy checks are NOT_RUN. Genuine refactoring/agentic review, actual teacher checkpoints and later deployment/submission remain pending. No Phase 04.3, merge, deployment or final tag was performed.
