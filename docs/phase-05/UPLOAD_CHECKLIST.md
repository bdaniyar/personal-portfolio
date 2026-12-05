# InfinityFree upload checklist

Target: https://bdaniyar.freedev.app/. Owner reported the ZIP unpacked into /htdocs on December5,2026. Source: **ee6488f** on integrated main. **All five remote SHA-256 values, sizes and MIME types are verified in Chrome/WebKit; actual hosted14/14PASS.** [Hosted report](HOSTED_VERIFICATION.md). The upload instructions below are retained for reproducibility; no replacement upload is needed for these documentation/test-runner changes.

Local paths below are relative to the repository root. The convenient archive is **dist/InfinityFree-htdocs.zip**; it contains exactly the five files below, without a src/ wrapper. Unpack it locally and upload its contents into the selected site’s htdocs/. Keep assets/ intact.

| Exact local file | Exact remote file | Bytes | SHA-256 |
| --- | --- | --- | --- |
| src/THIRD_PARTY_NOTICES.txt | htdocs/THIRD_PARTY_NOTICES.txt | 7048 | e81f0b93641f6999e9e3a73d43e43f7dcc15883d33f4d59cb8d25cafa23a51b3 |
| src/assets/index-CJ-nvMuv.js | htdocs/assets/index-CJ-nvMuv.js | 346959 | ce7ac2059886e91de5bb840c24af01675d110cd86c99031b258349d0994cb524 |
| src/assets/index-uKvyL59b.css | htdocs/assets/index-uKvyL59b.css | 15002 | 51ba3ad85554cfa0faa1d688b31df1478ac5db7768b182177f64c82b4380b74d |
| src/favicon.svg | htdocs/favicon.svg | 307 | b19acf8cae531bfcfb5d0ae900ebab00f716cbbd0e7a0718bf20df4a3966e460 |
| src/index.html | htdocs/index.html | 683 | bafbd8e0a978900a97fb3bb0a11bc3268c22546dc9a9af3469fd8813e9ba2ad6 |

Archive SHA-256: `9a7186a59b66287f0aa258ccf77c5e9e76e23a9b154c28bd63aca9c4674f7eae`.

1. Select the htdocs belonging to bdaniyar.freedev.app. Upload/replace index.html, favicon.svg, THIRD_PARTY_NOTICES.txt and the two files in assets/. Do not create htdocs/src/ or upload the whole repository.
2. Keep hosting account configuration separate. Remove a default welcome document only after identifying it as the provider starter for this new site; preserve unrelated files and provider configuration. No PHP/Node/Python runtime or route rewrite is needed for the portfolio.
3. Upload no frontend/, node_modules/, docs/, ai/, .private/, review build, credentials or source archive. No hosting password belongs in the chat or repository.
4. Once upload finishes, open the HTTPS root in a fresh browser and confirm that the portfolio replaces the welcome page. Report upload completion; actual hosted regression/privacy verification follows. A HTTP 200 or valid certificate alone does not prove that the portfolio is deployed.

Before upload, the target served the provider welcome page; those records remain historical. The uploaded portfolio now serves verified local bundles and an accurate hosting-cookie disclosure. Actual network/storage/cookies/redirects were checked: HTTPS works, HTTP is also served without forced redirect/HSTS, and the technical host cookie lacks Secure/HttpOnly. See the hosted report for precise scope and limitations.

The [manifest](../evidence/phase05/upload-package.json) records every file and archive hash. The final v1.0 tag and submission remain Phase 06 work.
