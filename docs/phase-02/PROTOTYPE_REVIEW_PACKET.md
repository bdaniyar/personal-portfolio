# CP-03 prototype review packet

The first usable version and current prototype are ready for review. CP-01, CP-02 and CP-03 remain `PENDING`. The owner authorized development while teacher feedback was outstanding. [Checkpoint register](../planning/TEACHER_CHECKPOINTS.md)

| Review subject | Material |
| --- | --- |
| Run the current prototype | `npm ci`, then `npm run dev`. Open `http://127.0.0.1:5173/`. The review build is optional for a static preview. [Commands](../../README.md) |
| Recover the first usable version | `v0.1.0-initial-ai-generated`, with separate raw prompt, initial screenshots and source archive. [Initial generation review](../implementation/INITIAL_GENERATION_REVIEW.md) |
| Architecture and page behavior | One static page, ten section anchors, local translations, two themes, accessible disclosure and owner-editable data. [Architecture and component map](../implementation/COMPONENT_MAP.md) |
| Responsive and multilingual preview | Desktop, 390 px and 320 px captures are recorded in the private evidence folder. [Verification results](VERIFICATION_RESULTS.md) |
| Risks and missing content | Draft facts and owner translations need confirmation. The production build gate rejects incomplete data. Teacher confirmation of platform indication and form testing is pending. [Owner checklist](OWNER_INPUT_CHECKLIST.md) · [Limitations](../implementation/KNOWN_LIMITATIONS.md) |

Suggested walkthrough: open Projects, follow a direct Education fragment, switch through EN, RU and KK, toggle the theme, and open and dismiss the mobile menu with a keyboard. Record actual feedback in the [change log](../planning/CHANGE_LOG.md) after the checkpoint.
