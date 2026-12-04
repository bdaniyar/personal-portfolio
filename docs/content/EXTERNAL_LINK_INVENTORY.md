# Current approved public destinations

All four professional contacts and the OqyAI source change are explicitly authorized by the owner in the Phase 03.1 prompt. No private team repository or StudyHub URL is published. Destination formatting and safeDestination validation remain unchanged: approved HTTPS links, or the existing restricted mailto format for email.

| Destination | Use | December 4 observation |
| --- | --- | --- |
| https://github.com/bdaniyar | Professional profile | Anonymous HTTPS returned 200. Chrome navigation timed out in this environment; no claim of a successful browser visit. |
| https://www.linkedin.com/in/bdaniyar/ | Professional profile | Correct approved HTTPS URL; Chrome followed it but received LinkedIn status 999. Public profile contents could not be checked. |
| https://t.me/brdaniyar | Telegram contact | Chrome returned 200 with title Telegram: Contact @brdaniyar. No message was sent. |
| mailto:daniarboranov3@gmail.com | Professional email action | Exact owner-authorized address and valid mailto scheme. Keyboard focus and native anchor checked. No mail app was launched and no message was sent; deliverability is not claimed. |
| https://github.com/bdaniyar/hotel-booking-api | Featured project source | Previously verified public source; retained unchanged. |
| https://github.com/bdaniyar/interview-trainer | Pythoria source | Previously verified public source; retained unchanged. |
| https://github.com/bdaniyar/oqyai | Personal public OqyAI source | Anonymous HTTPS returned 200; GitHub repository metadata confirms public visibility. Chrome navigation timed out in this environment. |

[Actual browser navigation outcomes](../evidence/phase03-1/external-links.json). The old Render demo is no longer displayed. Recheck external destinations in the final hosted phase; third-party access restrictions are not hidden or treated as successful browser checks.

## Phase 04.1 current retry

December 4: Chrome navigation and anonymous HTTPS now return 200 for the GitHub profile and all three public project repositories, with expected page identities. Telegram returns 200. LinkedIn again returns 999, so actual profile navigation remains unverified. These are the current results; older timeout observations above remain historical. No email or Telegram message was sent. [Current browser evidence](../evidence/phase04/external-browser.json), [HTTPS evidence](../evidence/phase04/external-https.json) and [limits](../phase-04/VERIFICATION_RESULTS.md).
