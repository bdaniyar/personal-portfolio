# Current visual system — Phase 03.1

The owner requested a neutral developer portfolio with a restrained blue accent. Typography carries the hero; there is no portrait, abstract illustration, fake terminal or fictional metric. Full-width headings introduce balanced grids. No new package, font download or image asset is required.

The [Phase 01 design](history/DESIGN_SYSTEM_PHASE_01.md), original wireframes and concepts are historical evidence. [ADR-006](decisions/ADR-006-owner-ui-refinement.md) records the owner-requested change; it is not teacher approval.

## Tokens

| Token | Light | Dark |
| --- | --- | --- |
| Page | #FAFAFA | #101113 |
| Surface | #F4F4F5 | #191A1E |
| Elevated | #FFFFFF | #202126 |
| Main text | #18181B | #F4F4F5 |
| Secondary text | #52525B | #B7B7C0 |
| Muted text | #62626C | #A1A1AA |
| Accent | #285DC4 | #8CB5FF |
| Accent hover | #204DA5 | #B1CDFF |
| Accent pressed | #193E88 | #75A5FF |
| On accent | #FFFFFF | #101113 |
| Decorative border | #E4E4E7 | #303037 |
| Control boundary | #71717A | #85858F |
| Focus ring | #285DC4 | #8CB5FF |

The requested starting secondary dark text was lightened slightly to retain comfortable contrast across card surfaces. Decorative borders do not carry information alone. Interactive contacts have an explicit boundary and underlined service label. Focus uses a two-pixel outline with a four-pixel offset. Active navigation has an underline as well as color.

## Calculated contrast

Minimum WCAG relative-luminance ratios across the three neutral backgrounds, or all primary-button fills. These token calculations are not a complete accessibility audit. [Unrounded results](../evidence/phase03-1/contrast.json).

| Pairing | Light | Dark | Target |
| --- | --- | --- | --- |
| Main text | 16.12 | 14.62 | 4.5 |
| Secondary and muted text | 5.49 | 6.27 | 4.5 |
| Links and hover | 5.53 | 7.78 | 4.5 |
| Button text | 6.08 | 7.72 | 4.5 |
| Control boundary | 4.40 | 4.40 | 3 |
| Focus indicator | 5.53 | 7.78 | 3 |

## Type and spacing

Use the existing system font stack, including Cyrillic and Kazakh fallback. Body text is 16px with 1.6 line height. Ordinary labels and tags are 14px. H1 scales from 40px to 80px; section headings from 28px to 36px. The footer privacy heading is 16px. Normal word wrapping preserves Russian words; only destination strings such as email may wrap anywhere.

The common content width is 1120px. Gutters range from 16px to 48px. Sections use 40–64px vertical padding, cards 19–28px, and grid gaps about 18px. Controls retain 44px touch targets. Borders and 8–12px radii establish hierarchy without shadows, gradients or visual effects.

## Layout and behavior

- Hero: one typography-led column, short introduction, location, two actions and three core technologies. Fits within the first desktop screen.
- Projects: equal-width two-column grid from 640px, one column below. Each card contains a meaningful original symbol, title, status, summary, contribution, three highlights and key tags. Links sit at the bottom; the private project has a plain status. Hotel Booking API stays first with a subtle optional featured label.
- Skills: six cards, three columns at 1024px, two at 640px, one below. Rows stretch to their content; there are no fixed card heights. Python is first. Two concise project evidence links replace repetitive links on individual skills.
- Education: two academic entries. Learning: four previously studied topics and two current subjects, grouped under shared status headings and displayed in a compact two-column grid.
- Activities: exactly two event cards. Participation and its certificate are separate typed records joined in the visible card.
- Interests: hobbies, professional interests, career plans and further learning form a 2×2 desktop arrangement. The plans marker wraps the two actual future-plan cards.
- Contacts: four native links, with an original service symbol, label and destination. Two columns on tablets, four on wide desktop, one on small mobile.
- Privacy: visible footer block at the unchanged anchor, above footer navigation. It retains the hosting and external-service disclosures.
- Theme action: a Sun means switch to light; a Moon means switch to dark. A localized accessible name and title describe the next action. System preference, explicit choice, persistence and blocked-storage fallback remain.

The sticky header publishes its measured height to CSS. Native anchors and direct fragments use that height plus 24px of scroll margin. Language changes preserve section position and focused language button. Reduced motion removes non-essential transitions.

## Phase 04.2 responsive correction

Header navigation now uses a container query at 80rem, so its switch to the compact menu follows the root text size as well as available inline space. Viewport media-query rem units are tied to the initial font size and caused the confirmed 200% root-font overflow at 1280px. The Home anchor itself now has 44px minimum width and height, with a 4px default header gap to retain the 320px layout. No content or visual identity was redesigned. [Debugging results](../phase-04-2/VERIFICATION_RESULTS.md).
