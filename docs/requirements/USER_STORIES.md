# User stories and acceptance criteria

Each criterion has a stable ID. The [traceability matrix](TRACEABILITY_MATRIX.md) links the criteria to planned tests.

| Story | User story | Requirements |
| --- | --- | --- |
| US-01 | As a recruiter, I want a concise introduction and education summary, so that I can understand the owner’s background quickly. | FR-01, FR-03 |
| US-02 | As a university teacher, I want to see accurate examples of selected learning and extracurricular work, so that I can understand how the student developed their skills. | FR-04, FR-07 |
| US-03 | As a technical hiring manager, I want to compare backend skills with project contributions, so that I can identify relevant evidence for an interview. | FR-05, FR-06, NFR-05, NFR-06, NFR-12 |
| US-04 | As a fellow student, I want to see hobbies and future plans, so that I can find shared interests and goals. | FR-08 |
| US-05 | As a recruiter, I want a professional contact link and a clear privacy statement, so that I can follow up and understand how my visit is handled. | FR-09, FR-10, NFR-05, NFR-06 |
| US-06 | As a mobile visitor, I want to find sections and change language on a narrow screen, so that I can use the site without zooming. | FR-02, FR-11, NFR-01, NFR-03, NFR-04 |
| US-07 | As a Kazakh-speaking visitor, I want to browse in Kazakh, so that I can read the content and controls in my preferred language. | FR-11, NFR-09 |
| US-08 | As a Russian-speaking visitor, I want to switch to Russian and keep my preference, so that I can return to the page in Russian. | FR-11, FR-12, NFR-09 |
| US-09 | As an English-speaking visitor, I want to switch to English from any main page, so that I can continue reading where I left off. | FR-11, NFR-09 |
| US-10 | As a keyboard-only visitor, I want visible focus and logical navigation, so that I can browse and operate controls without a mouse. | FR-02, NFR-02 |
| US-11 | As a visitor who is sensitive to motion, I want interactions to respect my system preference, so that I can explore the site comfortably. | NFR-11 |
| US-12 | As a returning visitor, I want to select a readable theme, so that I can use the portfolio comfortably in different lighting. | FR-13, NFR-02 |
| US-13 | As a visitor using a restricted browser, I want the site to remain usable when settings or optional media fail, so that I can still read and navigate. | FR-12, FR-14, NFR-09 |
| US-14 | As a university teacher, I want to open a reproducible public release, so that I can verify the same work on my own device. | NFR-05, NFR-07, NFR-08, NFR-10 |

| Criterion | Story | Given | When | Then | Requirements |
| --- | --- | --- | --- | --- | --- |
| AC-01 | US-01 | The approved English home is open | The recruiter reads the first content area | The display name, introduction, Python backend direction and language selector are visible | FR-01 |
| AC-02 | US-01 | The owner approved the education details | The recruiter opens Education in each language | KBTU, the exact major and the high school are present and match approved facts | FR-03 |
| AC-03 | US-02 | A previously studied learning area has been verified | The teacher opens the learning portfolio in each language | A verified entry has an accurate title, description and study status | FR-04 |
| AC-04 | US-02 | The achievements and activity entries have been reviewed | The teacher reads both categories | The published entries use approved facts and any event role, result or award matches its evidence | FR-07 |
| AC-05 | US-03 | An approved project and skill list exist | The hiring manager opens Skills and Projects | The skills are clear and the project explains its purpose, technologies and the owner’s contribution in each language | FR-05, FR-06 |
| AC-06 | US-03 | The production candidate contains project content and reused assets | The reviewer compares the build, repo and project links with the approved inventory | Project links resolve to the verified public targets, private claims are absent, and retained assets have sources, licenses and required credits | FR-06, NFR-05, NFR-06, NFR-12 |
| AC-07 | US-04 | The owner approved hobbies and plans | The student opens those sections in each language | Both kinds of content are readable and future goals are described as plans | FR-08 |
| AC-08 | US-05 | The hosted page and approved contact destinations are available | The recruiter opens a contact link and reads the privacy statement | The link reaches the expected professional destination and the statement describes storage, hosting and external links in the selected language | FR-09, FR-10, NFR-05, NFR-06 |
| AC-09 | US-06 | The site is open at 320 or 390 CSS pixels | The visitor follows navigation and switches language | All essential destinations remain reachable, controls remain usable, and the page has no unintended horizontal scroll | FR-02, FR-11, NFR-01 |
| AC-10 | US-07 | A main page is shown in another language | The visitor chooses Kazakh | The same page or section stays in view and essential content, labels, titles and metadata switch to Kazakh with `lang=kk` and readable characters | FR-11, NFR-09 |
| AC-11 | US-08 | A main page is shown in another language | The visitor chooses Russian | The same location remains and essential content and metadata switch to Russian with `lang=ru` and readable Cyrillic | FR-11, NFR-09 |
| AC-12 | US-09 | Each main page or essential section can be reached in another locale | The visitor chooses English from each location | The same location remains and essential content and metadata switch to English with `lang=en` | FR-11, NFR-09 |
| AC-13 | US-08 | The visitor selected Russian with storage enabled | The visitor reloads and revisits the site | Russian remains selected and the page language matches it | FR-12 |
| AC-14 | US-10 | The page is at its initial focus position | The visitor uses Tab, Shift+Tab, Enter and Space | Focus is visible and follows a logical order, a skip path reaches main content, and navigation and labeled controls work without a trap | FR-02, NFR-02 |
| AC-15 | US-11 | The system requests reduced motion | The visitor navigates and changes a preference | Non-essential motion is skipped and the content and controls remain usable | NFR-11 |
| AC-16 | US-12 | Both themes are available and storage is enabled | The visitor changes theme by keyboard and reloads | The selection stays active and ordinary text and large text meet their contrast targets | FR-13, NFR-02 |
| AC-17 | US-13 | Saved values are unsupported, storage is blocked, or optional media is unavailable in separate runs | The visitor loads the page and uses the controls | Essential content and navigation work, settings use supported fallbacks, and any visible recovery message is localized | FR-12, FR-14, NFR-09 |
| AC-18 | US-06 | A clean candidate static build is available | A peer completes the mobile tasks and three cold mobile performance runs are measured | The tasks have no unresolved blockers and the median results meet NFR-04 | NFR-03, NFR-04 |
| AC-19 | US-14 | A tagged or archived candidate is deployed | The teacher opens the HTTPS URL and the reviewer rebuilds from source and checks the browser matrix | The release serves working assets and essential paths in all three languages, reproduces from a clean checkout, and has no unresolved applicable high or critical issues | NFR-05, NFR-07, NFR-08, NFR-10 |
