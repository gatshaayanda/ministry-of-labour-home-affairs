# Ministry OS — offline/PWA review against PurePress

**Inspection date:** 28 December 2026  
**Repositories inspected:** `gatshaayanda/ministry-of-labour-home-affairs` and `gatshaayanda/purepress`  
**Scope:** source-level comparison of service workers, app-shell caching, IndexedDB persistence and the Ministry Citizen Account enquiry outbox. No physical-device offline interaction test is claimed.

## Ministry OS — verified implementation

### Installed app and public shell
- Versioned service-worker caches: `ministry-os-shell-v6` and `ministry-os-media-v4`.
- Required install shell includes `/`, `/offline` and `/offline/account`; installation fails if a required route or critical Next.js JavaScript/CSS asset cannot be cached.
- Public HTML uses network-first navigation with safe-response checks, bounded cache entries and an offline fallback.
- The worker excludes API responses and keeps private navigation routes (`/account`, `/requests`, `/orders`, `/admin`, `/invite`) network-only. A failed private navigation redirects to the dedicated offline recovery route rather than returning cached private HTML.
- Approved media is stored separately with host, entry-count and byte limits.
- A new worker waits for the user-visible refresh action; old Ministry and inherited Iteration 13 caches are cleaned in the worker's own namespace.
- The offline route and offline saved-enquiry route use the Ministry language boundary and expose English/Setswana UI.

### Citizen enquiry outbox
- Enquiries are persisted in IndexedDB (`ministry-citizen-outbox-v1`), not localStorage. Records are keyed by Firebase UID plus enquiry ID and include queue time, retry count and last error.
- The queue is bounded to 100 records. The app requests persistent browser storage where supported.
- The public Ministry submission path queues the enquiry under the authenticated citizen UID before attempting Firebase delivery. Citizen Account also has a queue/retry path.
- Sync verifies the current Firebase UID before sending. Firestore uses the enquiry ID as the document ID and a transaction that checks an existing document's citizen ID and request content. Matching retries are treated as already delivered; a reused ID with different details or another citizen's document is rejected.
- The page retries on the browser online event and when the app becomes visible. A single-flight promise prevents duplicate sync loops within one page runtime.
- The offline saved-enquiry route displays only records for the currently signed-in UID and provides retry/removal controls. Private enquiry content is not placed in the service-worker cache.

## PurePress reference characteristics inspected

PurePress BoardSignal's `public/sw.js` and `src/lib/boardsignal/offline` provide:
- Separate versioned shell, static and public caches; named offline routes and their hashed Next.js assets are precached.
- API responses are network-only. Authenticated/admin/player-room pages are not persisted as public HTML.
- UID-scoped IndexedDB stores for private snapshots, drafts and metadata. Reads verify the expected UID; sign-out/device cleanup can remove that UID's records or the app's own caches.
- A real no-store connectivity probe (`/api/boardsignal/connectivity`) rather than relying only on `navigator.onLine`.
- Bounded offline snapshots/drafts and explicit storage-persistence handling.
- Automated offline/PWA consistency test files, in addition to source-level checks.

BoardSignal-specific Player Room snapshots, chess state and push behavior are not Ministry requirements. The transferable strengths are its UID-scoped storage discipline, connectivity probe, bounded cache/data model and dedicated offline tests.

## Comparison — where Ministry stands

| Area | Ministry OS | PurePress reference |
|---|---|---|
| Install shell and hashed assets | Required shell routes and critical JS/CSS are precached | Same core pattern |
| Public HTML fallback | Network-first, bounded and privacy-filtered | Network-first, bounded |
| Private page privacy | Private routes and APIs are network-only | Private routes and APIs are network-only |
| Device persistence | IndexedDB enquiry outbox and offline media | UID-scoped IndexedDB snapshots, drafts and metadata |
| Identity isolation | Outbox key and reads are UID-scoped; sync rechecks auth UID | UID-scoped keys and expected-UID reads/cleanup |
| Duplicate protection | Firestore transaction and stable enquiry ID | Not a like-for-like enquiry workflow |
| Reconnect | Online event, app visibility and manual retry | Online state plus explicit connectivity probe |
| Background delivery | No service-worker Background Sync handler verified | No equivalent enquiry delivery workflow; do not copy product-specific behavior |
| Automated offline tests | Current verifier is primarily source/assertion checks; no end-to-end outbox behavior suite verified | Dedicated offline/PWA test files present |

## Remaining Ministry gaps — item 3

1. **Connectivity confidence:** Ministry relies on `navigator.onLine` to decide when to attempt sync. Add a no-store same-origin connectivity probe, with checking/reconnecting states, so captive portals and partial network failures are not mistaken for a working connection.
2. **Offline outbox behavior tests:** add executable tests for enqueue → reload persistence → same-UID sync, account switch, duplicate/concurrent retry, Firestore failure retention, reconnect and removal. The current verifier checks source invariants but does not prove those runtime behaviors.
3. **Unassigned local queue recovery:** the storage helper supports a local-unassigned UID when called without an authenticated UID, but the normal signed-in flow queues under the authenticated UID. There is no IndexedDB adoption path for unassigned records after sign-in. Keep this path from silently submitting under a different account; either remove the unused unassigned queue path or add an explicit, verified ownership-recovery flow.
4. **Cross-tab coordination:** the in-memory single-flight map covers one page runtime only. Firestore idempotency is the server-side safety net; add cross-tab coordination or verify simultaneous tabs with an executable test.
5. **Device QA:** verify on an installed Android PWA and desktop browser: install/update, disconnect network, submit, close/reopen, reconnect, sign in as the same citizen, confirm exactly one Firestore record, then repeat with a different account and confirm no cross-account delivery.

## QA boundary

- GitHub CI on `main` commit `6b552a13c62abb1a5ac7ab346c2307fad0318f1a` completed TypeScript, lint, identity/PWA checks and production build successfully.
- The source review above is not a rendered phone/desktop QA session.
- A Vercel deployment could not be opened from the connected Vercel account because the Ministry repository/project was not linked there. No live deployment or device interaction is claimed.
- Item 6 (production-readiness boundary) remains deferred exactly as directed.
