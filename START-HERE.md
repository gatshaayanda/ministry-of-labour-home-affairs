# START HERE — Ministry OS

This is the mandatory entry point for work in this repository. Ministry OS is the active product. Do not use inherited portfolio/Iteration 13 Business OS documents as its product specification when they conflict with the Ministry-specific rules below.

## Read first

1. **[AGENTS.md](AGENTS.md)** — binding product-owner rules, scope, preservation requirements and current work order.
2. **[GOLDEN-BASELINE.md](GOLDEN-BASELINE.md)** — exact accepted recovery point: branch `golden/ministry-os-2026-12-27`, commit `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`. Keep it unchanged. GitHub settings-level branch protection currently reports `protected: false`.
3. **[README.md](README.md)** — product surfaces and route overview.
4. **[FOUNDATION-BLUEPRINT.md](FOUNDATION-BLUEPRINT.md)** — actual code/data/PWA map.
5. Open the task-specific record from [docs/README.md](docs/README.md).

## Mandatory product-owner order

Complete each layer, verify it, then continue:

0. Preserve the exact golden recovery point and correct documentation.
5. Rendered mobile, desktop, accessibility and interaction QA.
2. Staff fee records and citizen-facing fees use the same data; verify fees against authoritative Botswana government sources.
1. Visible, useful, mobile-friendly Ministry service guide connected to real citizen service and enquiry journeys.
4. Complete English/Setswana citizen journey, including offline and enquiry states.
3. Durable, identity-safe, duplicate-resistant offline enquiry outbox and recovery.
6. Production-readiness boundary — **deferred until the product owner explicitly directs this layer**.

Do not reorder the work. Do not initiate layer 6. Do not add prototype/approval caveats to citizen-facing pages. Preserve the existing Staff Briefcase **DEMO ACCESS** label and mode.

## Repository reality checks before a scoped change

- Inspect current `main`, the exact golden recovery branch, relevant source files and the active task documentation.
- The public Ministry front door is `/`; Citizen Account is `/account`; staff Briefcase is `/admin`; public newsroom is `/news` and `/news/[slug]`; offline route is `/offline`.
- Inspect Firestore source rules and deployed rules separately. A repository rules edit does not deploy Firebase rules.
- Keep existing citizen submissions, staff CRUD, fee data, authentication flows, demo access and PWA behavior unless the active task explicitly changes them.
- Make one narrow change at a time. Report the actual changed paths and commit.
- Verify lint/build/CI, Vercel deployment, and rendered mobile/desktop QA as separate checks. Never claim a check that was not actually observed.
- After the ordered work reaches the offline-outbox layer, inspect Ministry OS and `gatshaayanda/purepress` directly for service-worker/cache behavior, offline identity, queueing, duplicate protection and reconnect recovery.

## Scope ownership

The product owner controls scope and sequence. Do not independently redesign the product, add unrelated features, reinterpret a requirement or start deferred production-readiness work. When the source reveals a concrete gap, fix only the gap that belongs to the active layer and preserve all unrelated behavior.
