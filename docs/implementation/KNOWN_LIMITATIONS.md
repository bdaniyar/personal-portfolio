# Known limitations

- Owner-authorized facts and contributions are now populated in EN/RU/KK. The consolidated translations await the owner’s one final content review. Automated consistency checking is not a human or native-speaker review.
- Review output contains an explicit review notice and stays under frontend/dist-review/. The production gate rejects missing final locale approval. Root src/ has no deployable index until that gate passes.
- The browser updates title, description and HTML lang. Initial HTML metadata is English, so crawlers that do not run JavaScript see English. There are no separate locale URLs or social metadata variants.
- Actual Phase 03 checks use Chrome on macOS with desktop and emulated mobile viewports. Peer testing, real mobile devices, broader browsers, a full accessibility and security review, performance and hosted HTTPS checks remain open.
- OqyAI is a hackathon prototype linking to the owner’s public source repository. LinkedIn returned 999 in browser checks; GitHub browser navigation timed out while independent HTTPS returned 200. StudyHub remains a private project in active development without a public source link.
- Teacher confirmation of the Codex platform reference, private raw AI evidence handoff and form-test applicability remains pending. All five supervision checkpoints remain pending.
- Final PDFs, slides, deployment and v1.0 belong to later phases. [Current results](../phase-03-1/VERIFICATION_RESULTS.md) and [remaining review](../content/OWNER_INPUT_REQUIRED.md).
