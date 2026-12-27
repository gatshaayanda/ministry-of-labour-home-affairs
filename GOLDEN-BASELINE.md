# Ministry OS — Golden Baseline

## Protected recovery point

The product owner accepted the Ministry OS experience at the exact Git commit below as the golden baseline. It is protected by a dedicated recovery branch.

- **Repository:** `gatshaayanda/ministry-of-labour-home-affairs`
- **Baseline commit:** `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`
- **Recovery branch:** `golden/ministry-os-2026-12-27`
- **Baseline date:** 27 December 2026
- **Recovery URL:** https://github.com/gatshaayanda/ministry-of-labour-home-affairs/tree/golden/ministry-os-2026-12-27

The recovery branch was created directly from the stated commit SHA. Keep it unchanged. Do not commit feature work to it, force-move it, or replace it with a later revision. If the product owner approves a new golden baseline, create a separately named recovery branch and document its exact commit.

## Product description

Ministry OS is the Ministry-specific citizen and staff service experience for Botswana's Ministry of Labour and Home Affairs. The application is intended to present and operate as an official institutional service experience: calm, clear, accessible, mobile-first and useful. Do not introduce prototype disclaimers, approval-pending banners, or similar presentation labels.

The accepted design direction is Botswana Civic Editorial / Civic Modernism: warm paper and neutral surfaces, institutional navy/ink and Ministry blue, editorial display typography with readable sans-serif interface text, restrained borders and depth, and high-contrast accessible controls. Public citizen journeys prioritize plain-language service discovery. Staff workflows prioritize operational clarity and information density.

## Existing product areas and behavior to preserve

- **Public Ministry front door:** institutional masthead, plain-language service discovery, search/common tasks, public information/news and service directory.
- **Citizen Account:** citizen-facing account and enquiry journeys, including submission and the existing enquiry state/record behavior.
- **Ministry Briefcase:** staff operational workspace and existing demo access, enquiry review/management and CRUD behavior.
- **Shared service information:** Ministry service catalogue and service journey data; citizen and staff surfaces should use consistent records.
- **PWA:** install experience, service-worker lifecycle, offline shell, cache namespaces, offline route, and update/recovery behavior.
- **Existing Firebase configuration, data access and security rules:** preserve as implemented; do not replace or weaken them to bypass an error.
- **Existing responsive design, typography, interaction feedback, keyboard focus and accessibility behaviors.**
- Any other functioning screen or behavior in the exact baseline commit, unless the product owner explicitly scopes a change to it.

The golden baseline records a recoverable source state; it does not itself assert that every environment or browser/device has been tested.

## Product-owner change order

The product owner set this execution sequence. Work layer by layer, complete and verify the current layer, then continue in this exact order:

0. **Protect the baseline and correct documentation.** Establish and preserve the exact recovery branch; make the project documentation describe Ministry OS and the actual repository rather than inherited Iteration 13 business-product material.
5. **Visual finishing.** QA and finish rendered mobile, desktop, accessibility and interaction quality without regressing accepted functionality.
2. **Fees and pricing presentation.** Staff fee records and citizen-facing service fee information use the same source data. Verify amounts, categories and effective dates against authoritative Botswana government publications.
1. **Ministry chat guide.** Visible, useful, mobile-friendly and connected to actual Ministry service and citizen enquiry journeys.
4. **Setswana.** Complete bilingual citizen journey, including offline and enquiry states.
3. **Offline enquiry outbox.** Durable, identity-safe, duplicate-resistant submission, sync and recovery.
6. **Production-readiness boundary.** This layer is explicitly deferred. Do not initiate it until the product owner says so.

Do not reorder, skip ahead, bundle unrelated cleanup, or independently redefine scope. Each layer is limited to its named outcomes and directly necessary changes.

## Recovery and change safety

1. Inspect the current `main` SHA, the protected recovery branch, relevant project instructions and target files before editing.
2. Keep changes scoped to the current numbered layer. Preserve unrelated accepted behavior.
3. Never reset or overwrite `main` wholesale to recover from a regression. Compare changes and restore only the affected files/behavior from the known-good commit.
4. Do not modify the golden recovery branch during routine work.
5. Push the requested, scoped changes to `main` after checks. Record the exact resulting SHA.
6. Report actual CI/build output separately from deployment state and rendered browser/device QA. Never claim a test, visual inspection, deployment, or offline scenario was performed unless evidence confirms it.
7. When comparing offline/PWA behavior, inspect Ministry OS and the product owner's `gatshaayanda/purepress` repository top-down. Compare actual implementation and measured behavior; do not assume either codebase is superior based only on documentation.

## Explicitly out of scope unless the product owner instructs otherwise

Layer 6 production readiness is deferred. Do not initiate changes to authentication architecture, roles, external integrations, hosting arrangements, or operational ownership as part of layers 0, 5, 2, 1, 4 or 3. Do not add user-facing caveats or pending-approval labels for these topics.

## Evidence record

- Golden branch creation source SHA: `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`
- The recovery branch is the exact commit snapshot; verify its SHA through GitHub before any recovery.
- Subsequent work and validation results belong in their own commits and QA notes, not by changing this protected snapshot.
