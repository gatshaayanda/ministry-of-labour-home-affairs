# Ministry OS — documentation map

This folder contains the Ministry OS product and implementation record. Use the root project rules and accepted recovery point as the authorities; older portfolio/Iteration 13 documents are reference material only where they do not conflict.

## Binding entry points

1. **[AGENTS.md](../AGENTS.md)** — product-owner scope, presentation rules, security/data contracts, current work order and change discipline.
2. **[GOLDEN-BASELINE.md](../GOLDEN-BASELINE.md)** — exact recovery branch and SHA, current branch-protection status, owner-directed sequence.
3. **[README.md](../README.md)** — product surfaces, actual routes and repository summary.
4. **[FOUNDATION-BLUEPRINT.md](../FOUNDATION-BLUEPRINT.md)** — current source map, Firebase collections, PWA and known implementation boundaries.

## Ministry OS implementation and decision records

- [Citizen Account workspace](CITIZEN-ACCOUNT-WORKSPACE.md) — Overview, My services, Activity, Profile, enquiry and account-data behavior.
- [Admin Briefcase and Citizen backlog](ADMIN-BRIEFCASE-AND-CITIZEN-BACKLOG.md) — staff access, enquiry lifecycle, current implementation findings and deferred backlog.
- [Ministry Briefcase design direction](MINISTRY-BRIEFCASE-DESIGN-DIRECTION.md) — cross-surface visual direction, staff workspace structure and demo-access behavior.
- [Ministry Briefcase version sections](MINISTRY-BRIEFCASE-VERSION-SECTIONS.md) — owner-supplied app-shell references adapted into Ministry workspace and citizen-journey sections.
- [Fee schedule source register](MINISTRY-FEE-SCHEDULE-SOURCES.md) — verified Botswana government fee sources, amounts, categories and effective dates.
- [PWA installation lock](PWA-INSTALLATION-LOCK.md) — project-specific install-card requirements.
- [PWA foundation](PWA-FOUNDATION.md) and [installation standard](PWA-INSTALLATION-STANDARD.md) — reusable technical and UX standards; check the Ministry implementation before treating any standard as runtime evidence.
- [Ministry offline assessment](PWA-MINISTRY-OFFLINE-ASSESSMENT.md) — source-level comparison with PurePress and the scoped offline enquiry outbox completion requirements.
- [Change safety standard](CHANGE-SAFETY-STANDARD.md) — scoped change and verification discipline.
- [Operational transparency](OPERATIONAL-TRANSPARENCY-STANDARD.md), [interaction clarity](INTERACTION-CLARITY-AND-FEEDBACK-STANDARD.md), [visual hierarchy](VISUAL-DIRECTION-STANDARD.md) and [design intelligence](DESIGN-INTELLIGENCE-AND-EXPERIENCE-QUALITY-STANDARD.md) — design/QA references.

## Owner-directed work order

The active order is **0 → 5 → 2 → 1 → 4 → 3**. Item **6 is deferred until explicit product-owner direction**. Do not reorder or broaden work based on an inherited document.

## Documentation rule

Update the relevant Ministry OS record when a scope decision, implementation fact, source verification or QA result changes. Distinguish source inspection, CI/build, deployed status and rendered device/browser QA. Documentation is not proof that a live system or Firebase ruleset has been verified.
