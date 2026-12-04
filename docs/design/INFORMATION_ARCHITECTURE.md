# Information architecture

The site has one route, `/`. The IDs below are anchors on that page and stay the same across all languages. The order puts project evidence near the introduction while keeping education and contact easy to reach.

| Order | Anchor or region | Visitor purpose | Content and behavior |
| --- | --- | --- | --- |
| Header | Site banner | Find sections or change preferences | Approved name or initials link to Home. Navigation links, language select and a theme button form separate groups. |
| Home | `#home` | Identify the owner and direction | Approved display name, professional title and short introduction. Primary link to Projects, secondary link to Contact. Optional approved portrait or original abstract visual. |
| About | `#about` | Understand the owner’s focus | Short personal introduction, backend interests and current university studies. |
| Selected Projects | `#projects` | Evaluate software work | Purpose, contribution, stack, approved project status and optional media, highlights, repository or demo links. Each published item has a stable `#project-<id>` anchor for evidence links. |
| Technical Skills | `#skills` | Connect skills to evidence | Languages, backend frameworks, databases, caching and background processing, DevOps and tooling, testing and AI integration. Link to approved project evidence when available. |
| Education | `#education` | Understand academic background | Timeline with KBTU, exact major and previous high school. Approved dates are optional. |
| Learning Portfolio | `#learning` | Review completed learning | Subject or learning area, description, practical knowledge and an optional related project. |
| Achievements & Activities | `#achievements` | See work beyond classes | Separate content groups for verified achievements and extracurricular or hackathon activities. |
| Interests & Future Plans | `#interests` | See motivations and goals | Personal hobbies and professional interests, with career and study goals presented as plans. |
| Contact | `#contact` | Find a professional destination | Approved GitHub and optional approved LinkedIn or professional email. Link to the privacy statement. |
| Privacy | `#privacy` | Read about browser preferences and hosting | Inline statement immediately after Contact inside main. Also reachable through footer and section navigation. |
| Footer | Site content information | Return home or open the statement | Privacy and Home links. Optional owner-approved copyright notice. |

## Navigation and controls

- At wide widths, show Projects, Skills, Education and Contact as primary links. A **Sections** disclosure lists the remaining anchors. At compact widths, one **Menu** disclosure covers all ten anchors in page order. There is one visible link for each destination within the active header layout.
- Both header layouts keep language and theme controls outside the disclosure. Use a labeled native select with readable names beside the **EN**, **RU** and **KK** codes, and a labeled dark-theme toggle. These controls update the current document and keep its fragment.
- Use standard hash links for Home, section links and cross-references. On explicit navigation, focus the destination heading while preserving the native scroll. Offset targets under the sticky header using the actual header height. Mark the visible main section with `aria-current="location"` in the active navigation. Passive scroll updates the current marker without writing browser history.
- On mount, resolve known fragments after the landmarks and headings exist. Map a project subanchor to Projects for the current marker. Unknown fragments leave the page usable, with Home as the initial current section. The visitor can continue with standard browser Back and Forward navigation.
- Follow approved project and professional destinations with standard links. Treat these as departures from the site, as shown in the editable [sitemap](../diagrams/sitemap.mmd).

See the [desktop](wireframes/desktop.svg) and [mobile wireframes](wireframes/mobile.svg) for the complete page and interaction annotations. The [accessibility design](ACCESSIBILITY_DESIGN.md) describes disclosure focus behavior.

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.
