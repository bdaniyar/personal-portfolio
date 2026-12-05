# Reflection

Draft for owner review.

When I started, I wanted a portfolio that showed my direction as a Python backend developer and met the TSIS requirements. The first Codex version gave me a working page with sections, language switching and themes. I kept that version under its original tag. This made the later changes easier to explain because I could compare them with the real starting point.

I used requirements and user stories to decide what mattered first. A visitor should find my education, understand what I did on a project and reach a professional contact quickly. The sitemap helped me group the content. The language sequence diagram helped me think about the whole action, including keeping the current section and changing the document language. A static React site was enough for these goals. It let me publish on a free host and keep the runtime simple.

My feedback on the early layout was practical. I chose a neutral blue style and shorter text so the content would be easier to scan. I kept Hotel Booking API first because it shows my backend work clearly. I checked which repositories could be linked and kept StudyHub unlinked. I also approved the three language versions for publication. For achievements, I used participation descriptions and avoided adding claims about rankings.

I learned to evaluate AI suggestions by asking what could be reproduced. An initial test found header overflow with enlarged text and a small Home target on narrow screens. The fixes used the available header space and a larger target. Refactoring then connected the menu state to the layout the browser actually rendered. During integration, a WebKit theme test exposed a timing gap. A focused reproduction helped isolate it, and the fix checks the current system theme after attaching the listener.

The independent code review gave me examples of when to accept, change or decline a suggestion. Closing the menu when focus leaves its links solved a real keyboard problem. I kept support for completed coursework and corrected the grouping for that valid data option. I deferred optional image integration and a separate system theme control because the current site already covered the agreed scope.

I uploaded the five static files to InfinityFree and used the live HTTPS URL for verification. The remote hashes matched the clean build. I learned that privacy also depends on hosting behavior. The host uses a technical browser check, so the footer explains it in all three languages. The application stores only language and theme preferences.

The independent participant reported no issues, and the remaining device and browser checks succeeded. I would record the exact test environments and anonymous task outcomes during future sessions. This would make the results easier for someone else to repeat. I would also confirm the private AI evidence handoff with the teacher and review the incomplete contrast checks in their actual browser states before adding new portfolio features.
