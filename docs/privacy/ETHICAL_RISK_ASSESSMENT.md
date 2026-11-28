# Privacy and ethical risk assessment

Likelihood and impact use Low, Medium and High. Residual risk is the expected level after mitigation. The student owner is accountable for the release. Review risks before generating the prototype, at quality review and before launch.

| Risk | Description | Likelihood | Impact | Mitigation | Residual risk | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| RK-01 | Oversharing personal information | Medium | High | Limit content to the approved inventory. Review Git diffs, image metadata, site output and demo material before sharing. | Low | Student owner |
| RK-02 | Student identifiers appear in a hostname, screenshot or metadata | Medium | High | Choose a non-identifying subdomain. Inspect build, documents, URLs and screenshots for identifiers. | Low | Student owner |
| RK-03 | Copyright or license violation | Medium | High | Prefer original text and system fonts, record each external source and license, and keep required credits. | Low | Student owner |
| RK-04 | Confidential project or recruitment content leaks | Medium | High | Omit restricted links and descriptions. Keep exact raw evidence private. Confirm permission with rights holders before any change. | Low | Student owner |
| RK-05 | AI-generated claims exaggerate work or invent facts | Medium | High | Verify each fact and contribution against owner evidence. Check copy against public sources where practical. | Low | Student owner |
| RK-06 | Generated wording introduces bias or stereotypes | Medium | Medium | Review framing and terminology across all three languages. Describe contributions fairly and ask reviewers to flag biased wording. | Low | Student owner |
| RK-07 | Incorrect translation changes meaning or hides key information | High | Medium | Maintain equal translation keys, review actual copy with the owner or fluent reviewers, and check deployed characters and layout. | Medium | Student owner |
| RK-08 | Unauthorized access to GitHub, vibe-coding or hosting account | Medium | High | Use unique credentials, enable multi-factor authentication where available, review account access and secure recovery options. | Low | Student owner |
| RK-09 | Tokens, passwords or keys enter Git, prompts or deployment files | Medium | High | Ignore credential paths, inspect staged content and generated output, and rotate and revoke any exposed credential promptly. | Low | Student owner |
| RK-10 | Publication exposes other people without consent | Medium | High | Obtain permission before any identifiable mention or media. Use anonymized peer-test notes and minimize team details. | Low | Student owner |
| RK-11 | External links change, redirect or become unsafe | Medium | Medium | Verify destinations and redirects before release and during later maintenance. Remove links that lose verification. | Medium | Student owner |
| RK-12 | Unnecessary tracking, remote fonts or third-party requests | Medium | Medium | Use local assets, omit analytics and embeds, inspect network and storage behavior, and describe hosting processing cautiously. | Low | Student owner |
| RK-13 | Unnecessary or unsafe dependencies enter the project | Medium | High | Inspect generated dependencies, keep a lockfile, review advisories and use only packages with a clear purpose. | Medium | Student owner |
| RK-14 | Teacher review or temporary hosting delay compresses quality checks | Medium | High | Arrange reviews early, keep an identifiable local build and allow time for host and release checks in Iteration 2. | Medium | Student owner |
