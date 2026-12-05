# Planned tests

The PDF requires at least 12 executed tests, automated checks where suitable and manual user testing with at least one other person (T6, pp. 28–29). This is the plan. TC-10 was executed on the Phase 03 local review build. The other 22 product tests are `NOT_RUN`. The [traceability matrix](../requirements/TRACEABILITY_MATRIX.md) maps every criterion to one or more tests.

Run local checks on the tagged or identifiable production candidate. Record the commit, date, actual environment, input or fixture, observed result and evidence. Use the designated locale, viewport and browser combinations rather than generalizing from one run. Automated accessibility checks supplement manual checks, including keyboard, contrast and image alternatives.

| Test | Scope and method | Expected result | Planned phase | Status |
| --- | --- | --- | --- | --- |
| TC-01 | Navigation · Playwright and keyboard. Activate each essential destination and check focus or location where relevant. | Every destination opens and the current location is clear. | 04 | NOT_RUN |
| TC-02 | Home and desktop · Manual or Playwright at 1024 and 1440 CSS px. Inspect the initial home, navigation and language control. | Approved identity, direction and selector are visible. Layout has no unexpected overflow or clipped controls. | 04 | NOT_RUN |
| TC-03 | Education · Compare each locale with owner-approved facts. | KBTU, major and high school match the approved facts. Extra dates have evidence. | 04 | NOT_RUN |
| TC-04 | Learning and personal content · Compare all three locales against the owner-approved content. | Completed learning has accurate descriptions, activities and achievements are supported, and hobbies and future plans read correctly. | 04 | NOT_RUN |
| TC-05 | Skills and project evidence · Review each locale against approved summaries and contributions. | Approved skills and project purpose, technologies and contribution are clear. Links connect relevant evidence where available. | 04 | NOT_RUN |
| TC-06 | Contact and project links · Manually follow actual destinations, including redirects, and compare with the approved inventory. | Each displayed link reaches the expected safe public destination. Essential links work. | 04 | NOT_RUN |
| TC-07 | English switch · Playwright. Switch from another locale across each main page or essential section. | Content, labels, error copy when present, metadata, title and `lang=en` update while location is preserved. | 04 | NOT_RUN |
| TC-08 | Russian switch · Playwright and text review on each main page or essential section. | Content, labels, error copy when present, metadata, title and `lang=ru` update with readable Cyrillic and preserved location. | 04 | NOT_RUN |
| TC-09 | Kazakh switch · Playwright and text review on each main page or essential section. | Content, labels, error copy when present, metadata, title and `lang=kk` update with readable Kazakh glyphs and preserved location. | 04 | NOT_RUN |
| TC-10 | Locale persistence · Playwright. Select Russian, reload and revisit in the same browser profile. | Russian persists and the page language matches. | 03 local / 04 final | PASS · local review only; [evidence](../phase-03/VERIFICATION_RESULTS.md) |
| TC-11 | Mobile and tablet · Playwright and device check at 320, 390 and 768 CSS px. Use navigation and language controls. | Content fits without unintended horizontal scroll, controls are usable and main sections remain reachable. | 04 | NOT_RUN |
| TC-12 | Accessibility · Run axe-core on representative states in each locale and both themes if shipped. Manually inspect landmarks, headings, skip path, keyboard focus, names, alt text and contrast. | Zero unresolved automated violations in audited states. Keyboard operation, alt text and text contrast meet NFR-02. | 04 | NOT_RUN |
| TC-13 | Theme · Playwright and keyboard. Select light and dark, reload and check text contrast in both. | The control is labeled and operable. The choice persists with storage and both themes meet the contrast target. | 04 | NOT_RUN |
| TC-14 | Reduced motion · Playwright and visual review with the system setting emulated. | Non-essential motion is skipped without disrupting controls or feedback. | 04 | NOT_RUN |
| TC-15 | Failure recovery · Use isolated runs with unsupported preferences, blocked storage and failed optional media. | Content and navigation remain usable, supported defaults apply, and visible recovery copy uses the selected locale. | 04 | NOT_RUN |
| TC-16 | Performance · Record three cold Lighthouse mobile runs against the production preview with the tool version and settings. | Median score ≥ 85 and median LCP ≤ 2.5 seconds. | 04 | NOT_RUN |
| TC-17 | Peer usability · Observe at least one other person finding education, switching locale and opening a professional link. | Each task outcome is logged. Blocking defects are corrected and retested before release. | 04 | NOT_RUN |
| TC-18 | Browser compatibility · Run core flows in stable Chrome, Firefox, Safari and Edge desktop, plus iOS Safari and Android Chrome. Use device evidence for mobile, with emulation as a supplement. | Core flows work. Record tested browser and OS versions and any limitations. | 04–05 | NOT_RUN |
| TC-19 | Security, originality and license review · Inspect source, history, production assets, generated claims, dependencies and attribution. Record review criteria, findings and dispositions. | No exposed credentials or unapproved material. No unresolved applicable high or critical dependency findings. Retained reused items have source and license records. | 04 | NOT_RUN |
| TC-20 | Clean static build · Follow documented commands from a clean checkout. Check locale and content files, dependency reasons and restorable source archive or tag. | Build exits successfully. The static output serves in preview and the release can be identified and reproduced. | 04–05 | NOT_RUN |
| TC-21 | Hosted HTTPS smoke · Open the InfinityFree URL on desktop and mobile. Exercise every essential navigation path and locale, review Kazakh and Cyrillic glyphs, and verify images, fonts and links. | HTTPS is valid, essential paths and assets work, and commit, URL, date, screenshots and limitations are recorded. | 05 | NOT_RUN |
| TC-22 | Locale parity and review · Compare locale keys, UTF-8 and terminology. Have the owner or reviewers review each published string and its context. | Every essential key is translated and reviewed across the three locales. | 04–05 | NOT_RUN |
| TC-23 | Privacy and storage · Compare statements in all three languages with actual storage and network requests. Check redirects and the production content against the privacy classification. | Copy matches the shipped site. App-written storage has only language or theme, requests are expected and prohibited data and tracking are absent. | 04–05 | NOT_RUN |

## Applicability and evidence

The PDF lists forms among the test areas (pp. 28, 32) and allows contact or professional links for the site (p. 35). The approved scope for planning uses outbound links, so form submission and form validation are out of scope. Review existing control inputs and fallbacks in TC-15 and contact destinations in TC-06 and TC-21. Authentication is optional under pp. 11 and 29, and this site has no accounts, sessions or restricted content. Form and authentication coverage are marked inapplicable, subject to the teacher’s interpretation at CP-01.

The planned private evidence root is `.private/test-evidence/`. Each test gets a directory by phase and test ID. Keep content with participant details private. Link sanitized logs or screenshots only after review. A result record should give the test ID, requirements, commit, environment, expected and actual result, status, defects, corrections, retest and evidence path.

## Prototype checks

Phase 02 smoke tests use a local review build and neutral fixtures. Their results are recorded separately, and all 23 acceptance entries remain `NOT_RUN` until their complete criteria are verified. [Phase 02 verification](../phase-02/VERIFICATION_RESULTS.md)

## Phase 03 local execution

TC-10 / T-13 passed on December 4 in the real-content local review. The other smoke and teacher-marker probes are compatibility evidence, with narrower coverage than the complete acceptance criteria. Final production acceptance, peer testing and hosted checks remain pending. [Current verification](../phase-03/VERIFICATION_RESULTS.md).
