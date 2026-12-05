# Phase 05 integration and production verification

December 5, 2026, Asia/Almaty. **Integration, owner upload and available hosted verification are complete.** The live portfolio at https://bdaniyar.freedev.app/ matches all five production-file hashes. Final actual-HTTPS run: **14/14 PASS**. [Hosted results, screenshots, privacy and limits](HOSTED_VERIFICATION.md). Physical devices, independent participant, incomplete browser matrix and teacher observations remain pending. No final v1.0, submission PDFs/slides/reflection or Microsoft Forms submission was created.

## Actual authorization and Git integration

The [owner receipt](OWNER_APPROVAL.md) records the real engineering/review evaluation and explicit integration authorization. EN/RU/KK publication approval persists. This is not teacher approval, an independent human usability session or a new native-speaker review.

| PR | Verified head | Normal merge commit | Actual result |
| --- | --- | --- | --- |
| [#4](https://github.com/bdaniyar/tsis01-24B031718/pull/4) · Phase 03 | f733de1e075cde10a7789eab44eb300ef164b1cf | 7a23b43a79619e7d22a81bda456054fe7799e469 | MERGED after exact head/base and clean mergeability check |
| [#5](https://github.com/bdaniyar/tsis01-24B031718/pull/5) · quality branch | 5a2c4d2bb34e9ade4a3f2514226ab606a8f28bc4 | a1adbabd8d401bd504b27db1b11af0dd7fdda59f | Created, actual diff reviewed, MERGED; initial main tree exactly matched the verified quality tree |
| [#6](https://github.com/bdaniyar/tsis01-24B031718/pull/6) · deployment corrections | 88059743d28af9f1ceb3da56ba03e4baf032275b | ee6488f0fe0ac4ba5d38f12224630ff5c9531e3e | MERGED focused theme correction and evidence-based hosting privacy disclosure |

Before each merge, the head/base and mergeable state were checked again. No CI status contexts/check runs were configured; their empty set is not described as CI PASS. Actual local checks below supply engineering evidence. All merges preserve both parents, history, old PRs, genuine AI records and historical failures/retests. No squash, rebase or force-push. Original generation tag still peels to dce9d3427d8a82069e1234a7e3356178fdd9f0ef. [Merge records](../evidence/phase05/pr4-integration.json), [quality](../evidence/phase05/quality-integration.json), [correction](../evidence/phase05/repair-integration.json).

## Failure found by required integration verification

The first clean a1adbab run had **87 PASS / 1 FAIL**: WebKit's TC-13 retained light after the system preference changed to dark. A five-run isolated retry reproduced it once (4 PASS/1 FAIL), so it was investigated rather than hidden by a successful retry. Initial theme reads in the bootstrap/App can precede the passive effect's media-query subscription; a change in that gap can be missed.

A deterministic scheduling fixture covers both initial reads and exposes current media at subscription. It fails in both engines before correction. The repair adds exactly one reconciliation call after listener registration in App.tsx; a saved visitor choice still wins. The new case and retained TC-13 pass **12/12 focused repeated executions**. The complete final main suite then passes, including every earlier scenario. [Initial integration failure](../evidence/phase05/review-initial-results.json), [repeat](../evidence/phase05/theme-repeat-results.json), [controlled before](../evidence/phase05/theme-fixture-before-results.json), [after](../evidence/phase05/theme-fixture-after-results.json). This is a correctness fix, not another design/refactoring phase. Code: 9303ef9.

The actual pre-upload host browser check used /aes.js and a technical __test cookie. Only privacy.hosting was updated in EN/RU/KK to explain possible host browser checks, technical cookies and request processing (8805974), under the owner's Phase 05 instruction. No separate human translation review is claimed. All other locale strings, portfolio data/model, CSS, favicon, runtime notice and dependencies remain unchanged. The default welcome page's remote fonts/assets are not described as portfolio requests. The actual deployed portfolio was subsequently checked; see the hosted report. [Pre-upload browser observation](../evidence/phase05/pre-upload-browser.json), [preservation/deltas](../evidence/phase05/candidate-preservation.json).

## Fresh final-main results

Final integrated main: **ee6488f0fe0ac4ba5d38f12224630ff5c9531e3e**. A separate clean main worktree received a fresh locked install and all actual commands. Its complete tree equals repair head 8805974. Results were not inherited from the quality branch. [Command exits/hashes and build](../evidence/phase05/integrated-verification.json).

| Executed check | Actual result | Evidence |
| --- | --- | --- |
| npm ci, TypeScript, production build, official validator | PASS; exact official schemas, 59 baseline IDs and 186 keys/locale retained | Command record; validation repeated for updated Phase 05 docs |
| Complete Chrome/WebKit review suite | **90 PASS / 0 FAIL / 0 SKIP**,134.125s;45 per engine | [Final scenarios](../evidence/phase05/review-results.json) |
| Actual root production subset | **34 PASS / 0 FAIL / 0 SKIP**,42.896s;17 per engine | [Production scenarios](../evidence/phase05/production-results.json); adds startup/TC-13 verification to the previous subset |
| Template compatibility | **3/3 per engine**, review and production | Exact eight data-section regions and language/menu selectors retained |
| Real submission/privacy checker subprocesses | **4/4 PASS** | Python command log hash in the command record |
| Sampled accessibility | **0 axe violations in 30 states**; six open-menu contrast incompletes retained | [Chrome](../evidence/phase05/axe-summary-chrome.json), [WebKit](../evidence/phase05/axe-summary-webkit.json); not full WCAG certification |
| npm full/runtime audits | **0 vulnerabilities** | [Full](../evidence/phase05/npm-audit-all.json), [runtime](../evidence/phase05/npm-audit-runtime.json) |
| Main source/history/archive audit | No pattern findings or PNG metadata chunks; requirement bytes unchanged | [Bounded audit](../evidence/phase05/source-audit.json), not proof of absence of every possible secret/image issue |
| Fresh build comparison | All five files exactly reproduce tracked final-main output; CSS/favicon/notices match Phase 04.4. JS and HTML reference change intentionally for the two corrections | [Manifest](../evidence/phase05/upload-package.json), [source hashes](../evidence/phase05/INTEGRATED_SOURCE_SHA256SUMS.txt) |
| Actual Safari 27.2 | Local desktop smoke: EN/RU/KK, education direct fragment, readable glyphs, theme/reload persistence, native Option+Tab menu exit, Space and Escape observed | [Exact native scope](../evidence/phase05/native-safari.json); not bundled WebKit or hosted/mobile/peer evidence |

Fresh local production Lighthouse 13.7.0 used three isolated profiles, storage reset,375×812 mobile, simulated Slow4G/CPU×4 and no concurrent browser test run. [Actual settings/runs](../evidence/phase05/performance/summary.json):

| Run | Score | LCP |
| --- | --- | --- |
| 1 | 100 | 901.2592 ms |
| 2 | 100 | 901.3048ms |
| 3 | 100 | 900.8147ms |
| Median | **100** | **901.2592 ms** |

The local median targets pass. Earlier Phase 04.4/04.2 metrics remain historical; no hosted performance or speed improvement is inferred.

## Upload and actual hosted verification

The owner reported the ZIP unpacked into /htdocs on December 5, 2026. [Exact upload checklist](UPLOAD_CHECKLIST.md) and [manifest](../evidence/phase05/upload-package.json) retain all five local/remote paths, bytes and SHA-256 values. Chrome and WebKit fetched every actual remote file: all ten engine/file comparisons match source ee6488f, HTTP 200 and expected MIME. No application changes or reupload were required during hosted testing.

[Full hosted report](HOSTED_VERIFICATION.md) records valid TLS 1.3, correct root/assets, ten fragments, KK/RU/EN content/metadata, themes, persistence, native engine keyboard and menu focus,320/375/1440px layouts, mandatory markers, blocked-storage recovery, network/privacy and screenshots. Final14/14PASS; six axe states have zero violations and six color-contrast incompletes. The initial13PASS/1FAIL caused by client-cancelled background favicons is retained alongside a separate stable probe and strict successful retests. Native Safari supplies an additional limited hosted desktop observation; a later input failure is not a keyboard pass.

The stable hosted visits have no failed requests, HTTP errors, console/page errors or mixed content. The actual provider browser check uses /aes.js and __test; app storage has only the two approved preference keys. The EN/RU/KK disclosure matches that behavior. HTTP itself also returns200 without automaticHTTPS redirect/HSTS; provider cookie Secure/HttpOnly flags are absent. These observed hosting limits remain documented.

## Acceptance and remaining manual work

**23 cases:20 PASS /0 FAIL /3 PENDING. 19 criteria:17 PASS /0 FAIL /2 PENDING.** TC-21/23 and AC-08 now have actual hosted evidence. Browser groups/supplemental rows do not inflate case counts. The official CSV has48 real records (45PASS/3historicalFAIL), retaining every old byte, initial failure and successful retest.

- TC-06: actual hosted clicks reach the three public project repositories and GitHub profile with200. The owner subsequently confirmed successful manual LinkedIn opening; automated999/sign-in-wall results remain historical. TC-06 is complete. Telegram's initial DOM-completion timeout was followed by an actual hosted-card verification:200, correct contact title and approved handle. No email/message sent.
- TC-11: emulated layouts pass; physical mobile/tablet portion NOT_RUN.
- TC-17/AC-18: one real independent participant still needed; local performance subcheck passes. [Live-site six-task protocol](../testing/PEER_TEST_PROTOCOL.md).
- TC-18/AC-19: Chrome/WebKit and limited actual Safari desktop observations do not complete Firefox, Edge, physical iOS/Android or actual teacher review. The known failed Firefox setup was not repeatedly retried; Edge was unavailable.

The previous pre-upload welcome page/TLS observation and upload-control limitation remain immutable historical evidence: [pre-upload transport](../evidence/phase05/pre-upload-probe.json), [unavailable upload control](../evidence/phase05/upload-control-availability.json). The owner subsequently performed the upload. Those earlier records are not current site status and are not erased.

Phase06 documentation inputs are ready with explicit manual holds. All five actual teacher checkpoints, Codex public-project-reference/raw-evidence handoff clarification and later final submission remain separate actions. Work stops short of final PDFs/slides/reflection, v1.0 and form submission.
