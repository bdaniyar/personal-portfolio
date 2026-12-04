Historical Phase 01 design. Relative links adjusted for this archive folder. Superseded by the [current system](../DESIGN_SYSTEM.md).

# Design system

Use warm paper and dark charcoal surfaces with one green accent. A strong project grid and a simple education timeline carry the visual identity. Use a small original line illustration for the optional hero visual. The site works with text-only project cards and without a portrait.

- Wireframes record layout, focus and order at [1440 CSS px](../wireframes/desktop.svg) and [390 CSS px](../wireframes/mobile.svg).
- The [desktop concept](../concepts/desktop.svg) shows dark mode. The [mobile concept](../concepts/mobile.svg) shows light mode. Both themes are intended for every viewport.

## Color tokens

Implement the palette as CSS custom properties. Use theme selectors to change values while retaining component roles.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--page` | `#F5F4EF` | `#141C1A` | Page and content margins |
| `--surface` | `#EEEDE6` | `#1B2723` | Secondary sections and illustration panel |
| `--elevated` | `#FFFEFA` | `#23332D` | Cards and expanded navigation |
| `--text` | `#182521` | `#F2F5F1` | Headings and main text |
| `--text-secondary` | `#365049` | `#CDD9D2` | Supporting copy |
| `--text-muted` | `#495B54` | `#A8B9AE` | Captions and metadata |
| `--accent`, `--link` | `#236047` | `#9DE0B7` | Primary fill and underlined links |
| `--accent-hover`, `--link-hover` | `#194D38` | `#C0F0CD` | Primary hover and link hover |
| `--accent-active` | `#143E2E` | `#7CCEA0` | Primary pressed fill |
| `--on-accent` | `#FFFFFF` | `#14251C` | Text and icons on primary fill |
| `--border` | `#D0D7CF` | `#405349` | Decorative dividers and card outlines |
| `--control-border` | `#677870` | `#788D80` | Boundaries that identify controls |
| `--focus` | `#005B73` | `#F0CE81` | Offset focus ring over a neutral surface |
| `--success` | `#226042` | `#A3DFAD` | Success text if needed |
| `--warning` | `#775017` | `#F1CA84` | Warning text if needed |
| `--error` | `#9A3935` | `#FFB1A6` | Error text if needed |

### Design contrast results

Calculated using WCAG relative luminance and unrounded ratios. Neutral backgrounds are page, surface and elevated. Each column gives the weakest pairing in that theme. Information uses meaningful text or symbols in addition to color.

| Pairings | Minimum target | Light | Dark |
| --- | --- | --- | --- |
| Primary text on neutral backgrounds | 4.5:1 | 13.50:1 | 12.07:1 |
| Secondary and muted text on neutral backgrounds | 4.5:1 | 6.15:1 | 6.45:1 |
| Link normal and hover text on neutral backgrounds | 4.5:1 | 6.31:1 | 8.71:1 |
| Primary button text on normal, hover and pressed fill | 4.5:1 | 7.41:1 | 8.54:1 |
| Primary fill against neutral backgrounds | 3:1 | 6.31:1 | 8.71:1 |
| Control boundary against neutral backgrounds | 3:1 | 3.98:1 | 3.74:1 |
| Focus indicator against neutral backgrounds | 3:1 | 6.52:1 | 8.75:1 |
| Success, warning and error text on neutral backgrounds | 4.5:1 | 5.94:1 | 7.64:1 |

The subtle card border is decorative. Use the control border or filled button for essential boundaries. Place the focus outline 3 px outside the control over a neutral background. Actual rendered contrast, forced colors, text sizing and focus visibility will be tested in Phase 04. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Typography and layout

Use `system-ui, -apple-system, "Segoe UI", "Noto Sans", Arial, sans-serif`. This stack uses fonts available on the device and sends no font request. Use the fallback stack for Latin, Cyrillic and `Ә Ғ Қ Ң Ө Ұ Ү Һ І ә ғ қ ң ө ұ ү һ і`. If a tested platform has missing glyphs, review a locally hosted licensed font with exact coverage before adoption. See the [asset inventory](../../content/ASSET_INVENTORY.md).

| Role | Size and line height | Weight |
| --- | --- | --- |
| H1 | Fluid 2.5–4.5 rem, 1.08 | 700 |
| H2 | Fluid 1.875–3 rem, 1.12 | 700 |
| H3 | 1.125–1.5 rem, 1.25 | 650 with available system weight |
| Intro | 1.125–1.25 rem, 1.55 | 400 |
| Body | 1 rem, 1.6 | 400 |
| Small navigation and captions | 0.875 rem, 1.45 | 500 or 600 |

Use an 8 px spacing rhythm with 4, 8, 12, 16, 24, 32, 48, 64 and 96 px steps. Main width is at most 1200 px, with about 64 characters per prose line. Use 16 px outer gutters at 320 px, 20 px at 390 px, and 24–48 px on wider viewports. Use 1 px borders, 8 px control radii and 12 px card radii. Leave rows free to grow under translation and zoom.

| Viewport | Layout |
| --- | --- |
| 320–639 CSS px | Single column, stacked hero actions, compact header and disclosure. Wrap long labels and allow a second header row when needed. |
| 640–1023 CSS px | Compact disclosure, roomier gutters, two-column card rows where card content fits. |
| 1024–1279 CSS px | Split hero and responsive project grid. Keep the compact header menu. |
| 1280 CSS px and above | Wider header with primary links and Sections disclosure. Project grid uses a featured card and narrower supporting card. |

## Components and states

- Primary actions use the accent fill and on-accent text. Secondary actions have neutral fill and control border. Links are underlined and increase underline thickness when hovered or active. All controls can wrap and have visible focus. Apply the 44 × 44 CSS px standalone target.
- Project cards use 24–32 px padding and plain text labels. A featured card has more space for project details. Keep whole cards free of nested clickable surfaces and provide explicit link targets. Skill groups and timeline entries use simple dividers and adapt to content height.
- Mark the current navigation location with an underline or bar and `aria-current`. Icons are 16–20 px within appropriately sized controls. Use original shapes or text by default.
- Use 120 ms for hover and focus color, up to 180 ms for simple disclosure transitions, and `cubic-bezier(0.2, 0.6, 0.35, 1)` for optional easing. Avoid entrance motion on essential content. Turn off smooth scrolling and non-essential transitions when reduced motion is requested.
