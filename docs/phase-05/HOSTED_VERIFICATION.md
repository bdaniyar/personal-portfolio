# Actual hosted verification

December 5, 2026, Asia/Almaty. The owner reported that the ZIP was unpacked into /htdocs. **The portfolio is live at https://bdaniyar.freedev.app/; all five remote files match the verified production candidate.** Exact upload time was not supplied. First browser verification began at 09:01:57 UTC (14:01:57 Almaty); the final run began at 09:11:33 UTC (14:11:33 Almaty). These are verification times, not inferred upload times.

Deployed source: **ee6488f0fe0ac4ba5d38f12224630ff5c9531e3e**, integrated main after normal merges of PRs #4, #5 and #6. [Integration, fresh 90/90 review and 34/34 production results](INTEGRATION_AND_VERIFICATION.md). [Upload manifest](../evidence/phase05/upload-package.json). No application file changed during hosted testing, so no replacement upload was required. Later evidence/documentation commits identify the verification work separately from the deployed source.

## Exact uploaded bytes and transport

Each file returned HTTP 200 with the expected size, SHA-256 and MIME type in both installed Chrome 158.0.8127.108 and bundled WebKit 27.2. Hashes were calculated from actual HTTPS fetch response bytes with Web Crypto after the provider browser check; a curl/browser-check HTML response was not mistaken for the application bundle. [Chrome observations](../evidence/phase05/hosted/chrome-summary.json), [WebKit observations](../evidence/phase05/hosted/webkit-summary.json).

| Remote path below /htdocs | Bytes | SHA-256 |
| --- | --- | --- |
| THIRD_PARTY_NOTICES.txt | 7048 | e81f0b93641f6999e9e3a73d43e43f7dcc15883d33f4d59cb8d25cafa23a51b3 |
| assets/index-CJ-nvMuv.js | 346959 | ce7ac2059886e91de5bb840c24af01675d110cd86c99031b258349d0994cb524 |
| assets/index-uKvyL59b.css | 15002 | 51ba3ad85554cfa0faa1d688b31df1478ac5db7768b182177f64c82b4380b74d |
| favicon.svg | 307 | b19acf8cae531bfcfb5d0ae900ebab00f716cbbd0e7a0718bf20df4a3966e460 |
| index.html | 683 | bafbd8e0a978900a97fb3bb0a11bc3268c22546dc9a9af3469fd8813e9ba2ad6 |

MIME: HTML text/html; JavaScript application/javascript; CSS text/css; SVG image/svg+xml; notice text/plain (HTML/notice also declare UTF-8). The root is the real portfolio, with no welcome/error page, review banner, noindex or fixture text. The local five-entry ZIP SHA-256 remains `9a7186a59b66287f0aa258ccf77c5e9e76e23a9b154c28bd63aca9c4674f7eae`; its deterministic ZIP timestamps are not deployment dates.

The normal trust store verified **TLS 1.3**, ZeroSSL ECC DV SSL CA 2, certificate valid November 4, 2026–February 2, 2027. No certificate errors were ignored. HTTPS root returns 200. **HTTP also returns 200; automatic HTTP→HTTPS redirection and HSTS were not observed.** Use the HTTPS URL in all submission sources. This limitation is retained; the working-HTTPS requirement does not establish enforced redirection. [Actual post-upload transport](../evidence/phase05/hosted/transport.json).

## Executed hosted checks

Command: `node scripts/verify-hosted.mjs --url https://bdaniyar.freedev.app/ --output .private/test-evidence/phase05/hosted/run-03`. It starts no local server, rejects HTTP/localhost substitutes and uses real HTTPS browser contexts. **Final run: 14/14 PASS**, seven groups per engine. [Exact result](../evidence/phase05/hosted/final-results.json), [run and case adjudication](../evidence/phase05/hosted/verification.json).

| Group | Actual coverage in each engine | Result |
| --- | --- | --- |
| HOST-01 | Portfolio identity; all five hashes/sizes/MIME; no review output | PASS |
| HOST-02 | Direct navigation and reload of home, about, projects, skills, education, learning, achievements, interests, contact, privacy; heading below sticky header | PASS |
| HOST-03 | KK/RU/EN actual text, title, description, HTML lang, four projects; light/dark at 320/375/1440 CSS px; eight nonempty data-section regions; no horizontal page overflow | PASS |
| HOST-04 | Initial native skip path; compact/wide disclosure traversal; forward/reverse focus exits; Escape; pointer destination focus; language/theme/menu test IDs | PASS |
| HOST-05 | Russian/dark persist after reload; three stable-state axe scans per engine | PASS; zero violations, color-contrast incomplete in all six sampled states |
| HOST-07 | Blocked LocalStorage still permits localized content, theme/language controls and localized recovery notice | PASS |
| HOST-06 | Stable hosted network/errors, actual cookie metadata, only approved app preference keys, no session storage, all three privacy strings | PASS |

Native keyboard automation uses Chrome Tab and macOS WebKit Option+Tab/Option+Shift+Tab, with real key activation and expected focus. This is desktop engine testing with emulated mobile layouts. It does not establish physical iOS/Android compatibility. The existing local 30-state axe results and measured theme-token contrasts remain separate; neither those nor the six hosted samples are full WCAG certification.

Thirty-six final viewport screenshots remain private. Three reviewed public examples show readable glyphs and controls after theme transitions: [375px KK dark](../evidence/phase05/hosted/chrome-375-kk-dark.png), [320px RU light](../evidence/phase05/hosted/webkit-320-ru-light.png), [1440px EN light](../evidence/phase05/hosted/chrome-1440-en-light.png). [Capture hashes and scope](../evidence/phase05/hosted/screenshots.json). No photo or remote font is needed by this portfolio; favicon and retained license notice were fetched and verified.

The pre-publication audit found one eXIf metadata chunk in the WebKit screenshot. Only that metadata was removed from the public copy; compressed IDAT pixel bytes remain identical and the untouched original stays private. [Initial metadata finding](../evidence/phase05/hosted/metadata-audit-initial.json), [successful source/metadata retest](../evidence/phase05/hosted/source-audit.json). No pattern findings or public PNG metadata remain in the audited scope. The pattern scan has its stated limitations and does not certify the hosting provider.

## Initial result and harness corrections

The first actual run was **13 PASS / 1 FAIL**, not silently discarded. Chrome HOST-06 counted 17 `net::ERR_ABORTED` background favicon requests while the scenario deliberately replaced/reloaded documents rapidly. All five files already matched in both engines. A separate stable visit returned the favicon with HTTP 200, correct bytes/hash and zero failed requests. [Initial result](../evidence/phase05/hosted/initial-results.json), [independent stable probe](../evidence/phase05/hosted/stable-favicon-probe.json).

The verifier now retains those stress cancellations explicitly, fails any other failed request, and requires an independent ordinary privacy visit to have no failed requests, HTTP errors, console errors or page errors, plus a successful favicon fetch/hash. It does not suppress general asset errors. Run-02 passed 14/14; final run-03 also passed 14/14 and retained 16 Chrome favicon cancellations (WebKit zero). Normal stable visits were clear in both engines. [First successful retest](../evidence/phase05/hosted/stable-retest-results.json).

Visual inspection also found that initial run-02 screenshots captured the intermediate 120ms theme colors. Accessibility scans already waited for animations. Final screenshots now wait for those transitions as well; the actual website CSS and uploaded bytes were unchanged. Only final, visually inspected captures are published. These are test harness corrections, not unverified site fixes.

## Actual privacy and security observations

- App-written LocalStorage is exactly `portfolio.locale` and `portfolio.theme`; session storage is empty. No accounts, password fields, processing forms, analytics or advertising trackers were observed.
- A first visit loads the hosting provider's same-origin HTTPS `/aes.js` browser check, sets a technical `__test` cookie and may redirect with `?i=1`. The final document loads only the verified application script. The stable portfolio visit has no external resource requests or mixed content. Outbound contact/repository clicks are intentional external navigation, not background tracking.
- Cookie metadata is recorded without values. The observed provider cookie is neither Secure nor HttpOnly; SameSite was Lax in Chrome and None in WebKit. It is provider infrastructure, not an application session. No credentials, cookie values or browser/account inventory are published.
- All three actual hosted privacy strings disclose possible host browser checks, a technical cookie and request processing, local preference storage and external services' policies. The disclosure was included in the uploaded candidate before upload. [Exact current copy](../privacy/PRIVACY_STATEMENT.md).
- Valid HTTPS does not imply forced HTTP redirection; that hosting limitation remains explicit. The earlier local dependency/source/history/license audits remain source-scoped evidence, not a penetration test of the provider.

## External links and actual Safari

Actual clicks from the hosted portfolio reached all three approved public project repositories and the professional GitHub profile with HTTP 200 and the expected destination. The individual GitHub contact check also recorded the correct profile title. This completes AC-08's contact-link and selected-language privacy requirement. [Contact navigation](../evidence/phase05/hosted/contact-destination.json), [all destination attempts](../evidence/phase05/hosted/external-destinations.json).

Automated LinkedIn requests returned **999** and a sign-in wall, retained in the original results. The owner subsequently confirmed “линкедин открывается я проверил”. This supplies a successful manual destination check; no browser/device or HTTP status was supplied or inferred. [Actual owner receipt](../evidence/phase05/hosted/owner-linkedin-check.json). The initial Telegram hosted click timed out waiting for DOM completion after reaching its URL. A separate follow-up observed the document commit, HTTP200 and rendered approved handle/contact action: the expected Telegram contact page is verified. [Actual follow-up](../evidence/phase05/hosted/telegram-followup.json). The initial timeout remains historical; no message was sent. Mailto was inspected without activation; no message, email or sign-in was performed. TC-06 is now PASS from the combined destination checks and owner manual LinkedIn confirmation. That confirmation does not supply an independent peer, teacher observation or browser/device-matrix result.

Actual **Safari 27.2** opened the hosted education fragment in a new task window. EN content, KK switch, light theme and KK/light/fragment persistence after reload were observed. A native screenshot showed readable Kazakh education/learning text below the header; RU and the five-link wide menu also worked. The subsequent native keyboard attempt encountered an automation input failure/reset, so no successful hosted Safari keyboard or task-window closure is inferred. No unrelated browser inventory is copied into evidence. [Precisely bounded native observation](../evidence/phase05/hosted/native-safari.json). The earlier successful local native keyboard smoke remains historical, distinct evidence.

## Acceptance and next-phase boundary

**Cases: 20 PASS / 0 FAIL / 3 PENDING out of 23. Criteria: 17 PASS / 0 FAIL / 2 PENDING out of 19.** TC-21's hosted smoke is complete for desktop/emulated mobile layouts and TC-23's hosted privacy portion is complete. Physical-device evidence remains explicitly pending in TC-11/18; no physical-phone pass is inferred. AC-08 is complete from the actual GitHub card navigation and hosted privacy. Historical failures remain in the CSV; its 48 executed records contain 45 PASS and 3 historical FAIL, which are not complete-case counts.

| Remaining item | Actual missing scope |
| --- | --- |
| TC-11 | Physical mobile/tablet observation; emulation already passes |
| TC-17 / AC-18 | One real independent participant completing the six tasks, including mobile navigation; performance subcheck already passes locally |
| TC-18 / AC-19 | Remaining browser/device matrix and actual teacher observation; Firefox profile failure, unavailable Edge and untested physical iOS/Android are not converted to passes |

The [peer task card](../testing/PEER_TEST_PROTOCOL.md) now points to the verified live candidate. Owner upload/self-testing and AI review are not an independent participant. Teacher checkpoints, the public Codex project-reference/private-evidence handoff and form applicability still need actual teacher responses.

Official metadata, demo/source text, README, test plan, traceability, privacy and current limitations now use the real HTTPS URL. Phase 06 can prepare final documents from this evidence, while keeping manual acceptance holds explicit. **No final v1.0, final PDFs/slides/reflection or Microsoft Forms submission was created.** The final tag must later identify the complete submission commit, not this earlier deployed-source commit alone.

After those updates, production build, official validator, runner syntax and diff checks passed again; all five locally rebuilt files still match the uploaded candidate. Application/build-validator source is unchanged from deployed main; historical CSV bytes and all59 requirement records remain intact. [Final source/build checks](../evidence/phase05/hosted/post-host-checks.json). A full local browser rerun was not needed for documentation, metadata and hosted test-harness changes; the actual hosted retests are recorded above.

The available Phase05 engineering/evidence changes are on deploy/phase-05-infinityfree in [review PR#7](https://github.com/bdaniyar/tsis01-24B031718/pull/7). PR #7 was subsequently merged with owner authorization in Phase 06. This report retains the Phase 05 acceptance snapshot. See the [Phase 06 record](../phase-06/MANUAL_ACCEPTANCE.md) for the newer manual results. Deployed application source remains ee6488f.

After the destination follow-ups, official validation confirmed48 executed CSV records (45PASS/3historicalFAIL),20PASS/3PENDING cases and preserved historical bytes. [Owner-check validation](../evidence/phase05/hosted/owner-check-validation.json). Earlier checkpoint JSONs retain the counts actually observed at their own timestamps.
