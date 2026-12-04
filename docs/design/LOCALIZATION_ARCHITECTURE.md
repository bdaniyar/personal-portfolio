# Localization architecture

Three UTF-8 resource files share one key structure. Supported locales are English (`en`), Russian (`ru`) and Kazakh (`kk`). English is the initial and recovery locale. Resources are bundled locally so switching languages takes no network request.

| Area | Design |
| --- | --- |
| File layout | Use `src/i18n/locales/en.json`, `ru.json` and `kk.json`. Group keys as `nav.projects`, `controls.language.label`, `controls.theme.dark`, `sections.education.heading`, `projects.<id>.purpose`, `privacy.statement`, `errors.preferencesNotSaved` and `meta.title` or `meta.description`. |
| Content parity | Compare key sets and non-empty values. Validate that each published text key resolves in every file. Invalid keys fail the release check. Avoid silent per-key English fallback in a Russian or Kazakh document. |
| Initialization | Validate the saved value and check that the selected locale is complete. Otherwise use English. Initialize i18next from local resources and set `document.documentElement.lang`, the document title and meta description for the active locale. |
| User control | Use a native select with a localized label. Show both the locale code and its readable name, such as “EN · English”, “RU · Русский” and “KK · Қазақша”. Use native selection state. The select uses keyboard behavior supplied by the browser. |
| Switching | Validate the target locale and resource key set before changing it. Capture the current visible section before changing text. Keep the fragment and selector focus. After updating copy and metadata, align the same section only if translation reflow moves it out of view. That adjustment uses no history write and does not move focus. Then try to store the locale. |
| Recovery | If a requested bundle is unexpectedly incomplete, keep the current complete locale and give a short localized status if the user initiated the change. On startup use English if another locale is invalid. Invalid or unavailable storage allows switching in memory. Never show raw translation keys. |
| Encoding and glyphs | Set UTF-8 in the document and source. Check Russian Cyrillic and Kazakh `Ә Ғ Қ Ң Ө Ұ Ү Һ І ә ғ қ ң ө ұ ү һ і` using the system font stack. Allow labels and headings to wrap. Recheck the glyphs on the hosted candidate and on real mobile browsers. |
| Search and sharing | The initial static HTML has English metadata. Browsers with JavaScript update index-page metadata for the chosen language. The design has no locale-specific URLs, prerendered variants or separate social previews. Crawlers that only read initial HTML see the English metadata. |

Run a key and content coverage check for all three languages. Have the owner or fluent reviewers read the text in context, including error and privacy copy. Test same-section switching via TC-07, TC-08 and TC-09, reload and revisit via TC-10, fallback via TC-15, hosted glyphs via TC-21 and full parity via TC-22. Check long Russian and Kazakh labels at 320 CSS pixels and with zoom. [i18next fallback options](https://www.i18next.com/principles/fallback)

## December 4 implementation update

The official guide supersedes the language-select design with visible pressed-state KK/RU/EN buttons and adds real content-region markers. Editable code now lives in frontend/src/. The validated root src/ will hold the static upload. The [change record](../phase-03/COMPLIANCE_UPDATE.md) explains the new controls, paths and release checks. Historical wireframes and ADRs remain design evidence.
