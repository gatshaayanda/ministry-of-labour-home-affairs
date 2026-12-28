# Ministry OS

Ministry OS is a Ministry-specific citizen service and staff operations experience for Botswana's Ministry of Labour and Home Affairs. Its public experience is designed around clear service discovery and citizen journeys; the Ministry Briefcase provides the staff operational workspace.

**Product and change authority:** the product owner's ordered work sequence and protected recovery point are recorded in [GOLDEN-BASELINE.md](./GOLDEN-BASELINE.md). The exact accepted baseline is commit `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`, preserved on `golden/ministry-os-2026-12-27`. Read [AGENTS.md](./AGENTS.md) before making changes. Keep each change scoped to the current owner-directed layer.

## Product areas

- **Public Ministry experience:** institutional masthead, plain-language service search and discovery, common tasks, service catalogue and public information.
- **Citizen Account:** citizen account and enquiry journey, submission and enquiry record states.
- **Ministry Briefcase:** staff operational workspace, enquiry review and management, existing demo access and CRUD.
- **PWA:** installable application experience, service-worker app shell, offline route and update/recovery handling.

Preserve working behavior, existing Firebase configuration/data/rules, service catalogue records and Ministry-specific identity. The user-facing experience should look and feel institutional and official; do not add prototype disclaimers, pending-approval labels or similar caveat copy.

## Visual and interaction direction

Botswana Civic Editorial / Civic Modernism: warm paper and neutral surfaces, institutional navy/ink and Ministry blue, readable editorial typography, accessible high-contrast controls, restrained visual ornament and clear task hierarchy. Public citizen experience is plain-language and mobile-first; staff experience is operationally dense but legible.

## Product-owner work order

The current sequence is strict:

0. Protect exact golden baseline and correct documentation.
5. Rendered mobile, desktop, accessibility and interaction QA/finishing.
2. Align staff fee records and citizen-facing fee information to shared data; verify fees against official Botswana sources.
1. Visible, useful, mobile-friendly Ministry chat guide connected to real Ministry journeys.
4. Complete bilingual Setswana/English citizen journey, including offline and enquiry states.
3. Durable, identity-safe, duplicate-resistant offline enquiry outbox and recovery.
6. Production-readiness boundary — deferred until the product owner explicitly directs this layer.

Do not reorder or begin layer 6 without that instruction. Avoid unrelated changes.

## Development and checks

Use the repository's current package scripts and CI workflow. Inspect their actual definitions before running or reporting checks. For PWA/offline QA, compare the Ministry implementation against the product owner's [PurePress repository](https://github.com/gatshaayanda/purepress), including its service worker, cache strategy, offline data paths, submission behavior, reconnect/sync and identity handling. Documentation is not proof of execution: report build/CI, deployment and browser/device QA independently.

## Repository guidance

- [AGENTS.md](./AGENTS.md): project rules and product direction.
- [GOLDEN-BASELINE.md](./GOLDEN-BASELINE.md): exact recovery SHA, preserved recovery branch, current GitHub protection status, scoped sequence and recovery rules.
- [docs/README.md](./docs/README.md): documentation index.
- [docs/PWA-FOUNDATION.md](./docs/PWA-FOUNDATION.md): reusable PWA contract; apply it by inspecting Ministry OS's actual implementation rather than assuming inherited baseline content is accurate.
- [docs/MINISTRY-FEE-SCHEDULE-SOURCES.md](./docs/MINISTRY-FEE-SCHEDULE-SOURCES.md): source-verified fee amounts, categories, effective dates and source register.
