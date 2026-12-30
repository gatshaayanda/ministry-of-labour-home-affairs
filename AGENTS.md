# Ministry OS — active work instructions

This file is the single source of project instructions. The only active work is:

1. **Issues in the current implementation**
2. **Offline: complete the Citizen Account and Ministry Briefcase experience so the required journeys remain usable offline, with correct reconnect and sync behavior.**

Do not introduce additional workstreams, redesigns, research projects, presentation tasks, feature roadmaps or documentation. Do not revive older instructions or roadmaps from previous commits or chats. The product owner controls priorities and acceptance.

## 1. Issues in the current implementation

Inspect the actual current code and identify defects that prevent existing functionality from working correctly. Fix them one at a time, in priority order, with the smallest complete change.

Current confirmed issues to address:

- **Citizen notifications:** both `src/app/api/notifications/citizen/register/route.ts` and `src/app/api/notifications/citizen/request-updated/route.ts` contain a malformed Bearer-token regular expression. Correct authentication parsing and test the citizen registration/preferences and staff-triggered notification flows.
- **Citizen local drafts:** enquiry drafts must be isolated by signed-in citizen UID so one account on a shared device cannot see another account's personal draft data. Preserve email-matched migration from the older signed-out device-local draft store. Saved-service shortcuts remain non-sensitive browser-local preferences, not account records, and must be labelled accordingly.
- **Fee schedule authority:** the bundled service catalogue currently takes precedence over Firestore fee schedules for bundled services, while the Briefcase can save fee edits to Firestore. Resolve the conflicting source-of-truth behavior so staff edits, published fee schedules and citizen-facing service details agree. Do not invent fees; retain source references and effective dates.

Re-inspect each issue before changing it. The list is a starting point, not permission to assume surrounding code is unchanged. Complete and verify one defect before moving to the next. Do not mix unrelated fixes into a commit.

## 2. Offline parity

After the current implementation defects are addressed, inspect and complete the offline journeys for both:

- **Citizen Account:** cached app shell and service information, account-specific local data and drafts, browser-local saved-service shortcuts, queued enquiries, clear not-submitted versus submitted states, safe reconnect, identity matching, duplicate prevention and recovery after reload or account switching.
- **Ministry Briefcase:** offline reopening, previously verified staff/demo access where supported, the correct locally available workspace data, clearly marked local pending changes, safe reconnect/synchronisation and preservation of audit and identity boundaries.
  - The current implementation caches service and enquiry snapshots under the staff UID and keeps enquiry status/response updates in a separate UID-scoped local outbox. On reconnect or app return, refresh the server snapshot and retry the outbox; never lose the pending overlay during refresh.
  - Google staff sign-in and first-time role verification require connectivity. Offline staff access is limited to a same-device Firebase-authenticated session with a previously server-verified role. Demo access is separate and must never be described as an authenticated staff identity or as a write to Ministry records.
  - Service catalogue edits and newsroom publishing currently require connectivity. Keep these limitations explicit unless a complete, role-checked offline draft and synchronisation path is implemented.

Offline must not be described as online parity merely because the route shell loads or a local queue exists. Test actual user journeys: prepare online, disconnect, reload/reopen, perform supported actions, reconnect, sync, reload and confirm the resulting server state. Clearly identify actions that genuinely require connectivity. Do not represent queued local changes as saved Ministry records.

Inspect the service worker, cache strategy, IndexedDB/local storage, Firebase persistence, identity handling and sync/retry code directly. Use the existing implementation and tests as evidence. Do not add a parallel offline architecture unnecessarily.

## Execution rules

- Work only on sections 1 and 2. No unrelated scope.
- Inspect the current `main` code before each change. Preserve existing working functionality and data.
- Make the smallest complete, maintainable change. Do not perform broad refactors.
- Work on one defect or offline gap at a time. Push scoped, requested changes to `main`.
- Preserve the current baseline snapshot at `golden/ministry-os-2026-12-30` (starting commit `d45689bd6ba3a56c11f4d30c3db7bdb31dac5883`) as the recovery point for this development cycle. Do not commit to, rebase, force-update or otherwise alter that branch. Also leave the earlier `golden/ministry-os-2026-12-27` branch untouched. Continue development on `main` only. GitHub currently reports repository branch protection as disabled, so this is an immutable-by-process recovery snapshot, not a server-enforced protected branch.
- Run the relevant existing checks and add/update focused verification where needed.
- Report separately what was inspected, changed, tested locally, passed in GitHub CI, deployed and actually verified in a browser or on a device. Never claim a test or QA step that was not performed.
- The product owner is the final reviewer. Do not substitute unsolicited product opinions or expand the agreed scope.
