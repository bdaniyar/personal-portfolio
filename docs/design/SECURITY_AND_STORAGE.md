# Security and preference storage

The portfolio makes no application-level personal data collection. InfinityFree may process technical request information while serving files. Visitors who follow external links use those services under their own practices. Keep the [three-language privacy draft](../privacy/PRIVACY_STATEMENT.md) and verify it against the shipped behavior. This design still stores only the two preferences described there, so a copy change is unnecessary at this stage.

## Preference contract

| LocalStorage key | Allowed values | Initial fallback |
| --- | --- | --- |
| `portfolio.locale` | `en`, `ru`, `kk` | `en` |
| `portfolio.theme` | `light`, `dark` | System color preference where supported, else light |

LocalStorage is scoped to the site origin. Guard access to `window.localStorage` itself and guard each read and write. Compare strings to the allowlists and ignore invalid values. Apply preferences in memory before attempting a write. A blocked or denied write does not undo the visible change. A localized polite status can explain that a deliberate selection applies for this visit only. Avoid automatic writes on load, including when adopting a system theme or rejecting a bad value. An explicit theme choice takes priority over system changes until the visitor clears storage or selects the other theme. Store no contact details, secrets, identity, token or tracking identifier. [MDN LocalStorage reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## Assets, links and deployment

- Treat every byte of `dist/` as public, including metadata, maps, bundled JSON and media. Keep private evidence, contact details without approval, original photos and raw content outside source imports, `public/` and build inputs. Scan the output and review Git history before release.
- Prefer local assets, original visual work and minimal dependencies. Remove unused scaffolding and packages from any generated prototype. Record upstream versions and relevant notices when packages are installed. Avoid remote scripts, embeds, analytics and application API calls.
- Approve and validate external destinations as HTTPS URLs, with optional owner-approved professional `mailto:` addresses. Check redirects and prevent credentials in URLs. Use the same tab by default. If a new tab is needed, disclose it in the link name and apply `rel="noopener noreferrer"`.
- Use text content through React. Avoid raw HTML injection and executable media. Keep optional media dimensions stable when known and hide or replace a failed image locally while retaining its project title, description and links. Localize any shown error.
- Keep host credentials out of client configuration, Git and prompts. Commit only approved source and back it up through Git. Keep an identifiable release tag or archive. Use HTTPS on the public subdomain and verify the certificate, asset requests, deep links and public paths in Phase 05.
- Hosting control, outages and TLS administration depend on InfinityFree. Confirm the web root, HTTPS and any available headers during deployment. The application design does not depend on custom headers, server rewrites or a server-side runtime.

The [content model](CONTENT_MODEL.md) defines the release gate. Runtime verification is planned through TC-06, TC-15, TC-19, TC-20, TC-21 and TC-23. Forms and accounts are outside the link-only scope. The Phase 00 applicability question stays open at CP-01.
