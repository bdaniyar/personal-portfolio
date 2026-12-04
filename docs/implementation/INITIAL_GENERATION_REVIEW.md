# Initial generation review

OpenAI Codex generated the Phase 02 prototype on November 28, 2026, Almaty time. The exact input was preserved before generation and the first usable output was tagged before engineering changes. [Prompt receipt](../ai-evidence/prompts/PHASE_02_CODEX_INITIAL.md) · [AI use register](../ai-evidence/AI_USE_REGISTER.md)

| Initial evidence | Location |
| --- | --- |
| Original commit | `dce9d3427d8a82069e1234a7e3356178fdd9f0ef` |
| Immutable review reference | `v0.1.0-initial-ai-generated` |
| Reproducible source | `git archive v0.1.0-initial-ai-generated`. A ZIP and SHA-256 receipts also exist in ignored local storage. |
| First browser check | Vite development server at `http://127.0.0.1:5173/`. Chrome rendered the H1, applied the system theme and moved to Projects with heading focus in all four initial captures. No console errors were observed in those checks. |
| First screenshots | `.private/ai-evidence/phase-02/initial/` has `desktop-en-light.png`, `desktop-en-dark.png`, `mobile-en-light.png` and `mobile-en-dark.png`. |

## Findings and changes after the snapshot

| Observation | Engineering change |
| --- | --- |
| The initial 390 px screenshot wrapped the wordmark inside a word. | Narrow layouts keep a compact wordmark and use an icon-only menu control with a localized accessible name. The language select also has more room for its full Russian and Kazakh labels. |
| Vite warned that extensionless config imports and JSON imports without attributes will be unsupported by its future native config loader. | Added explicit module extensions and JSON import attributes in the config path. The current build emitted its static assets without that warning. |
| A post-snapshot browser check found Contact lost its current-section marker near the bottom of the page. | The navigation tracker now retains a visible explicit fragment when the document cannot scroll farther. |
| A later test exposed a timing issue after the skip link. Its delayed focus transfer could override the next focused control. | The skip link focuses main immediately. Other fragment transitions only move focus if the browser or visitor has not already moved it elsewhere. |
| The original review was usable before the approved source had any content. It needed a way to inspect incremental public edits locally. | Added a loopback content mode and tightened release inputs. Review strings stay in the fixture module. The release gate checks unregistered public files. |

Failure traces for the two navigation findings are stored privately with current verification. Personal data, external links and translation approval remain pending. These changes occurred within the implementation exchange. Separate debugging, refactoring and review exchanges belong in the register when those interactions occur.
