# Design review packet

**For CP-01 and CP-02.** The owner authorized Phase 01 on November 28, 2026 while teacher feedback and some profile details were still outstanding. PR #1 records the merged baseline. Both teacher checkpoints remain **PENDING**. Actual feedback belongs in the [checkpoint register](../planning/TEACHER_CHECKPOINTS.md) and resulting changes in the [change log](../planning/CHANGE_LOG.md). [Phase 00 PR](https://github.com/bdaniyar/personal-portfolio/pull/1)

## CP-01 · Requirements and privacy

Review the scope, prioritized backlog, acceptance criteria, release-content rules and privacy classification. Confirm the recording of form-test applicability for a link-only site. Pending personal facts need owner approval before release. [Requirements](../requirements/REQUIREMENTS.md) · [Backlog](../planning/PRODUCT_BACKLOG.md) · [Privacy classification](../privacy/PRIVACY_CLASSIFICATION.md) · [Owner checklist](../content/OWNER_INPUT_REQUIRED.md)

## CP-02 · Architecture and design

| Material | Evidence |
| --- | --- |
| One root page with stable section anchors and global language and theme controls | [Information architecture](../design/INFORMATION_ARCHITECTURE.md) · [Editable sitemap](../diagrams/sitemap.mmd) · [Sitemap preview](../diagrams/rendered/sitemap.svg) |
| Complete low-fidelity layouts | [Desktop wireframe](../design/wireframes/desktop.svg) · [Mobile wireframe](../design/wireframes/mobile.svg) |
| Original visual system and selected section concepts | [Design system](../design/DESIGN_SYSTEM.md) · [Desktop dark concept](../design/concepts/desktop.svg) · [Mobile light concept](../design/concepts/mobile.svg) |
| Runtime and static hosting boundaries | [Architecture](../design/ARCHITECTURE.md) · [Editable component UML](../diagrams/components.puml) · [Component preview](../diagrams/rendered/components.svg) |
| Visitor navigation, preferences and failure handling | [Editable sequence UML](../diagrams/sequence.mmd) · [Sequence preview](../diagrams/rendered/sequence.svg) · [Storage and security](../design/SECURITY_AND_STORAGE.md) |
| Approved-data fields, localized strings and keyboard behavior | [Content model](../design/CONTENT_MODEL.md) · [Localization](../design/LOCALIZATION_ARCHITECTURE.md) · [Accessibility](../design/ACCESSIBILITY_DESIGN.md) |
| Decision trade-offs and full baseline coverage | [Design traceability and ADRs](../design/DESIGN_TRACEABILITY.md) · [Task 03 checklist](ASSIGNMENT_COMPLIANCE.md) |

### Design decisions for review

Static hosting limits cost and application state. Changes require a fresh build and upload. Section anchors simplify navigation and preserve context. The single HTML document has one initial metadata set. Bundled locales need key parity but allow switching without a network request. Two browser storage values support repeat visits, with working in-memory settings when blocked. System fonts and CSS motion preserve readability and limit dependencies.

### Outstanding inputs

Confirm the display name and translated spelling, major, school, completed subjects, achievements, activities, interests, plans, project contributions and the approved contact method. Optional portrait and project media need permission. Teacher questions concern scope and privacy, the anchor-based layout and the review of translated content. [Owner checklist](../content/OWNER_INPUT_REQUIRED.md)
