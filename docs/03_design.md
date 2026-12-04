# Design

## Sitemap and wireframes

[Sitemap source](diagrams/sitemap.mmd), [desktop](diagrams/desktop.svg) and [mobile](diagrams/mobile.svg). The original Phase 01 SVGs remain as historical designs. The language control change is documented below.

## UML diagrams

[Sequence](diagrams/sequence.mmd) and [components](diagrams/components.puml), with [rendered previews](diagrams/rendered/components.svg).

## Architecture and page structure

Editable React code lives in frontend/. Validated release files are promoted into root src/. Review builds stay in frontend/dist-review/. [Architecture update](phase-03/COMPLIANCE_UPDATE.md)

## Navigation

Stable anchors remain. The actual compact Menu button has data-testid="menu".

## Language switching

Visible KK, RU and EN buttons have data-testid="lang-kk", "lang-ru" and "lang-en", localized accessible group name and aria-pressed. They update text, HTML lang, title and description while preserving section and appropriate focus.

## Storage

Only portfolio.locale and portfolio.theme. Failed reads recover and failed writes leave an in-memory choice. [Storage](design/SECURITY_AND_STORAGE.md)

## Design decisions and trade-offs

Five original ADRs remain in [design traceability](design/DESIGN_TRACEABILITY.md). The December 4 update replaces the native select with buttons to satisfy actual browser checks, using extra header space.

## Reused components

[LICENSES.md](../LICENSES.md) records actual sources. Original illustrations and system fonts continue.
