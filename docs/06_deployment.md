# Deployment and launch

**Live portfolio: https://bdaniyar.freedev.app/.** The owner reported the ZIP unpacked into /htdocs on December5,2026 (Asia/Almaty). Actual HTTPS verification confirms that all five remote files match the approved production bytes from integrated main **ee6488f0fe0ac4ba5d38f12224630ff5c9531e3e**. Exact upload time was not supplied; verification times are recorded separately.

[Actual hosted report](phase-05/HOSTED_VERIFICATION.md): **14/14 PASS** in Chrome/WebKit, all ten fragments, three locales/metadata, themes, persistence, menu/native engine keyboard/focus,320/375px and desktop, all mandatory markers, blocked storage, correct MIME/favicon/notices, valid TLS1.3 and no stable-visit network/console/page errors or mixed content. Six axe states have zero violations and six contrast incompletes. Actual Safari also has a limited hosted desktop smoke observation. [Exact uploaded files/checksums](phase-05/UPLOAD_CHECKLIST.md).

[Integration results](phase-05/INTEGRATION_AND_VERIFICATION.md) retain PRs#4/#5/#6, fresh90/90 review,34/34 production,4/4 checker tests and clean five-file reproduction. Initial real failures and retests remain recorded. No app change or new upload was needed during hosted verification.

The provider uses a same-origin browser-check script and technical __test cookie; EN/RU/KK privacy text matches that behavior. App LocalStorage has only portfolio.locale and portfolio.theme; session storage is empty. HTTP also serves200 without automaticHTTPS redirect/HSTS, and the host cookie lacks Secure/HttpOnly. These hosting limits are recorded without exposing cookie values or account data.

Current acceptance: **19 PASS/0 FAIL/4 PENDING of23; criteria17 PASS/0 FAIL/2 PENDING of19**. Human peer, physical devices, remaining browser matrix, restricted external destinations and teacher/platform-reference clarification remain incomplete. [Current limitations](implementation/KNOWN_LIMITATIONS.md), [peer task card](testing/PEER_TEST_PROTOCOL.md).

Metadata and demo/source text now use the real HTTPS URL and deployed source. Final v1.0, PDFs/slides/reflection and Microsoft Forms remain Phase06 work. The eventual tag must include the complete final submission, not only the deployed application source. No hosting credential belongs in Git or AI evidence.
