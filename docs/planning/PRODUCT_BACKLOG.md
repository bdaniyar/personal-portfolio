# Product backlog

MoSCoW priorities are **Must have**, **Should have**, **Could have** and **Won’t have** for this release. The status column records the initial planning state. See the [roadmap](../ROADMAP.md) for current phase status and the [requirements](../requirements/REQUIREMENTS.md) for the baseline.

| ID | Task | Related requirements or references | Priority | Dependencies | Iteration | Initial status | Expected deliverable |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PB-01 | Create the scope, requirements, criteria and evidence baseline. | T1, T6, T7 | Must have | Assignment PDF | 1 · P00 | READY | Reviewable planning documents and CP-01 materials |
| PB-02 | Inventory content, collect owner input, review permissions and draft privacy copy. | FR-01, FR-03, FR-04, FR-05, FR-06, FR-07, FR-08, FR-09, FR-10, NFR-06, NFR-12, T2 | Must have | PB-01 | 1 · P00–P02 | READY | Trilingual inventory and approval record |
| PB-03 | Design page structure, desktop and mobile flows, UML and two trade-offs. | FR-02, FR-11, FR-12, NFR-01, NFR-02, NFR-07, T3 | Must have | CP-01, PB-01 | 1 · P01 | PLANNED | Editable design documents for CP-02 |
| PB-04 | Generate and preserve the first usable Bolt.new version and inspect it. | NFR-05, NFR-07, NFR-12, T4, T7 | Must have | PB-03, CP-02 | 1 · P02 | PLANNED | Exact prompt, first usable output and initial review |
| PB-05 | Build the semantic core, navigation, content and language foundation. | FR-01, FR-02, FR-03, FR-04, FR-05, FR-06, FR-07, FR-08, FR-09, FR-10, FR-11, FR-14, NFR-01, NFR-02, NFR-07 | Must have | PB-02, PB-04 | 1 · P02 | PLANNED | Local prototype and CP-03 review material |
| PB-06 | Complete and review all translations, accessibility, layout and recovery behavior. | FR-02, FR-11, FR-14, NFR-01, NFR-02, NFR-09, NFR-11 | Must have | PB-05, CP-03, owner content | 2 · P03 | PLANNED | Reviewed English, Russian and Kazakh candidate |
| PB-07 | Persist language and provide light and dark themes. | FR-12, FR-13, NFR-02, NFR-06, NFR-11 | Should have | PB-05, PB-06 | 2 · P03 | PLANNED | Accessible preferences and graceful fallback |
| PB-08 | Add restrained transitions if the quality gate has time. | NFR-02, NFR-04, NFR-11 | Could have | PB-06 | 2 · P03 | PLANNED | Optional motion with a reduced-motion path |
| PB-09 | Execute automated and peer tests, record defects and verify fixes. | FR-02, FR-11, FR-14, NFR-01, NFR-02, NFR-03, NFR-04, NFR-08, NFR-09, T6 | Must have | PB-06, candidate build | 2 · P04 | PLANNED | At least 12 executed test cases across required applicable categories, traceability and peer evidence |
| PB-10 | Review security, dependencies and code with an agent. Verify and record decisions. | NFR-02, NFR-05, NFR-06, NFR-07, NFR-12, T6, T7 | Must have | PB-06, PB-09 | 2 · P04 | PLANNED | Owner-verified findings and evidence for CP-04 |
| PB-11 | Upload the static release to InfinityFree and run hosted checks. | FR-09, FR-11, NFR-05, NFR-08, NFR-09, NFR-10, T8 | Must have | PB-09, PB-10, CP-04 | 2 · P05 | PLANNED | HTTPS site, launch evidence and tagged or archived source |
| PB-12 | Assemble the submission, reflection and demonstration. Update the AI record across both iterations. | NFR-07, NFR-10, T7, T8 | Must have | PB-11, actual evidence | 2 · P06 | PLANNED | Exact five-part package, 400–600 word reflection and CP-05 material |
| PB-13 | Keep registration, authentication, form processing, tracking and paid hosting out of this release. | FR-09, FR-10, NFR-06, NFR-10 | Won’t have | Scope decision | 1–2 | EXCLUDED | Static site and applicability note |
| PB-14 | Defer extra languages and optional copyrighted artwork. | FR-11, NFR-09, NFR-12 | Won’t have | Three-language baseline | 2 | EXCLUDED | Three complete locales and approved assets only |
