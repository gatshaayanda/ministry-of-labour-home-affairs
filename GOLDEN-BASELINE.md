# Ministry OS — Golden Baseline

The product owner accepted the Ministry OS state on **27 December 2026** as the golden baseline. This is the exact recovery point to preserve while scoped improvements proceed on `main`.

## Exact recovery point

- **Recovery branch:** `golden/ministry-os-2026-12-27`
- **Commit:** `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`
- **Repository:** `gatshaayanda/ministry-of-labour-home-affairs`
- **Production app:** [ministry-of-labour-home-affairs.vercel.app](https://ministry-of-labour-home-affairs.vercel.app)

The recovery branch points to the accepted commit exactly. Do not commit to it, force-move it, or replace it with a later state. Work continues on `main`; this branch is the rollback point.

## GitHub branch-protection status

The repository branch endpoint was checked on **28 December 2026** and reports `protected: false`. The exact recovery branch exists, but GitHub settings-level branch protection is not enabled. Do not describe it as settings-protected.

The connected GitHub actions available in this session can preserve and inspect repository branches, but do not expose a branch-protection/ruleset write operation. A repository owner must enable protection in GitHub repository settings if settings-level deletion/force-push prevention is required. Until then, the project rule is to keep the recovery branch unchanged.

## Product standard

Ministry OS must continue to look and operate as the Ministry system presented to citizens and staff. Do not add prototype labels, approval-pending markers, or implementation caveats to the citizen-facing experience. Preserve existing Firebase flows, citizen enquiries, staff Briefcase CRUD and demo access unless the product owner explicitly authorises a scoped change.

## Current owner-directed scope

The active work is limited to the product owner's requested deliverables:

1. Verified Botswana government service fees shared by the Citizen Account and Ministry Briefcase.
2. Offline Citizen Account with identity-scoped local data and safe enquiry recovery.
3. Offline Ministry Briefcase with identity/role-scoped snapshots and auditable pending changes.
4. Citizen opt-in/out notifications for meaningful enquiry status and staff-response updates.
5. Preservation of the accepted Ministry app shell and PWA identity.

Do not add unrelated roadmap items or change the accepted shell. Keep the exact golden branch unchanged. Push requested work to `main` and report source checks, CI/build, deployment and physical-device QA separately.

## Change discipline

- Inspect the current implementation and documentation before changing a file.
- Preserve the accepted design and all unrelated working behaviour.
- Make the smallest scoped change for the active item.
- Verify the actual changed paths, build/CI results, deployment status and rendered QA separately. Never claim a check that was not run and observed.
- Keep the exact golden branch unchanged.
