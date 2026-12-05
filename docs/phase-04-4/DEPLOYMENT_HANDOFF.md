# Phase 05 deployment handoff

Prepared December 5, 2026 (Asia/Almaty). This is a local candidate handoff, **not deployment or final acceptance**. No v1.0 tag exists. [Current independent review/results](REVIEW_REPORT.md), [official decisions](../05_ai_review.md).

## Identifiable upload

Source **c60187c** on test/phase-04-quality. [Artifact manifest](../evidence/phase04-4/production-artifacts.json), [clean rebuild](../evidence/phase04-4/clean-production.json) and [source checksums](../evidence/phase04-4/SOURCE_SHA256SUMS.txt) identify the candidate. Subsequent evidence/documentation commits do not change it. Rebuild and rerun checks after any integration or source change.

- [ ] In Phase 05, select the integrated/reviewed commit and run npm --prefix frontend ci, npm run typecheck, npm run build and npm run check:submission. Compare the five generated files with the recorded hashes; do not upload stale output after a failed build.
- [ ] Create/select the owner's free InfinityFree subdomain/account, confirm its actual document root and enable/verify valid HTTPS. Supply credentials through the hosting UI or private credential mechanism, never Git, chat evidence or submission files.
- [ ] Upload the **contents of root src/** into that site's **htdocs/**: index.html, favicon.svg, THIRD_PARTY_NOTICES.txt and assets/ with the hashed JS/CSS. Do not create htdocs/src/. Do not upload frontend/, node_modules/, docs/, ai/, .private/ or review output. Remove only identified stale files from this portfolio's own upload after checking ownership.
- [ ] Confirm root index/relative asset paths. This is static HTML/CSS/JS with fragment navigation: no Node/Python/backend/database/runtime service, authentication or rewrite rule is required on the host. The existing notices must remain available.

The local build and production compatibility checks confirm all three approved locales, all eight teacher regions, static root/asset resolution and absence of review notice/fixture data. They do not prove host behavior. Only the approved public content is bundled; the release gate remains active.

## Real hosted verification

- [ ] Record actual integrated commit, URL, upload date, browser/OS and screenshots. Check valid TLS and HTTPS redirects, no mixed content, root and every deployed asset returning the intended resource, correct MIME types and retained license notice.
- [ ] At desktop and narrow/mobile widths, open all ten fragments directly, reload, activate navigation, leave both menus with native forward/reverse Tab, use Escape and pointer links. Verify destination focus, header clearance, no horizontal scroll and 320px usability.
- [ ] Exercise KK/RU/EN, HTML lang/title/description, Kazakh/Cyrillic glyphs, same-section locale changes, both themes, persistence, denied/invalid storage and reduced motion. Recheck the eight teacher markers and 375px menu.
- [ ] Follow exact approved external destinations and redirects. LinkedIn's latest recorded HTTP 999 remains unresolved; obtain a genuine successful human check or retain the limitation. Verify mailto without sending a message.
- [ ] Run hosted network/storage/privacy inspection in each locale, after redirects and in a clean profile. Only portfolio.locale and portfolio.theme may be app-written. Record any provider-injected cookies/scripts/requests and reconcile actual behavior with the localized privacy statement before acceptance (TC-21/23, AC-08/19).
- [ ] Complete the existing independent-human protocol (TC-17, AC-18), physical-device portion (TC-11), and missing working Firefox, actual Safari/Edge, iOS Safari and Android Chrome sessions (TC-18, AC-19). Bundled WebKit and emulation do not substitute. Do not repeat the broken local Firefox launch unchanged.
- [ ] Append only real executed results to docs/tests.csv. Keep pending composite criteria absent until complete; preserve historical failures and retests. Re-adjudicate all 23 cases and 19 criteria from their full scope.

## Safe integration sequence

[Observed PR references](../evidence/phase04-4/integration-refs.json): PR #4 is OPEN, head f733de1e075cde10a7789eab44eb300ef164b1cf, main 1adf66481939b599154a876ac6cff4bcad9e15af. Recheck both immediately before authorized integration.

1. Owner reviews/authorizes merging [PR #4](https://github.com/bdaniyar/tsis01-24B031718/pull/4) at that head. Use a normal merge commit to preserve ancestry and existing history.
2. Then compare the quality branch with updated main and prepare its review PR when requested. It descends from PR #4's head. Use a normal merge; do not squash/rebase/force-push or replace the repository. If main changes, resolve on an isolated integration branch and review actual conflicts.
3. Rerun full review/production/teacher/schema/audit/build checks on the integrated commit and compare production hashes. Preserve the original v0.1.0-initial-ai-generated tag. No merge, new PR, deployment or v1.0 creation was performed in Phase 04.4.

Real teacher checkpoints, Codex public-project-reference/raw-evidence handoff clarification, final report/AI PDFs, slides, 400–600-word reflection, demo/source submission files, final tag and form/commit hand-in remain later academic work. Deadline: December 6, 2026, 23:59 UTC+5. Existing publication approval needs no repetition.
