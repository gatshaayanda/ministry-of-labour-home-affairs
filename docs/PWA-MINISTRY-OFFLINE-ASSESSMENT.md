# Ministry OS — offline and notification assessment

**Inspection date:** 28 December 2026  
**Repositories:** `gatshaayanda/ministry-of-labour-home-affairs` and `gatshaayanda/purepress` (BoardSignal implementation)  
**Scope:** source-level comparison. No browser, deployed-site, physical-device or installed-PWA interaction test is claimed.

## Ministry OS offline behavior

### Public app shell
- Ministry uses versioned shell/media caches: `ministry-os-shell-v6` and `ministry-os-media-v4`.
- Required shell routes include `/`, `/offline` and `/offline/account`; required shell/critical assets must be cached before worker installation succeeds.
- Public navigation is network-first with safe-response checks, bounded public HTML and offline fallback.
- API responses and private navigation routes remain network-only. The worker does not return cached private HTML for `/account` or `/admin`.
- Approved service/announcement media is stored separately in bounded IndexedDB.
- The service worker can redirect an offline `/account` navigation to `/offline/account`, a recovery screen rather than the full private Account application.

### Citizen Account and enquiry submission
- The enquiry outbox is IndexedDB-backed (`ministry-citizen-outbox-v1`), keyed by Firebase UID and enquiry ID. It is bounded and requests persistent browser storage where supported.
- Sync verifies the active Firebase UID and uses a Firestore transaction with stable request IDs to reject cross-account reference reuse and treat an identical already-written request as a successful retry.
- Citizen Account queues locally before attempting Firebase delivery, then retries on browser online and page visibility events. Local queue state is not the same as a Ministry-received enquiry.
- The offline recovery route reads only the currently signed-in UID's pending records and exposes retry/removal controls.
- A signed-in citizen can preserve a queued enquiry while offline. A citizen who is not already authenticated cannot complete the authenticated submission while offline and must reconnect to sign in.
- Existing browser-local drafts can remain on the device, but full Account history, current request status, staff responses, profile and live service data are not guaranteed offline. The private `/account` page itself is not cached.

### Ministry Briefcase / admin
- `/admin` is private and network-only; no private admin HTML is served from cache.
- Enquiry register, service catalogue editing, fee records and Newsroom management use live Firebase/Firestore data.
- No UID-scoped offline admin snapshots or durable staff write queue were found. Staff workflows should be treated as online-only.

### Ministry News
- Public News routes may have their public HTML shell cached after a successful visit.
- News archive and article pages fetch published article data client-side from Firestore. No offline article snapshot or service-worker cache of article data was found.
- Therefore cached News HTML does not guarantee article titles, bodies or images will be available offline. Treat published News content as online-only until a deliberate public-content snapshot is built and tested.

## PurePress / BoardSignal reference

The inspected BoardSignal implementation provides:
- Separate shell, static and public caches; precached offline routes and their discovered hashed Next.js assets.
- API responses and private admin/app/connect routes remain network-only.
- UID-keyed IndexedDB stores for snapshots, drafts and metadata; reads verify the expected UID and account-switch handling clears prior-UID private data.
- Selected Player Room and social information can be saved as timestamped, read-only offline snapshots. These are not live data and do not support all actions.
- A no-store same-origin connectivity endpoint and explicit online/offline/checking/reconnecting states.
- Dedicated PWA/offline consistency test suites.
- A service-worker push handler and notification-click navigation.

BoardSignal is not fully offline:
- APIs and private admin/app/connect pages still require a connection.
- Inbox/live messaging requires network. Text drafts remain unsent until the user explicitly sends after reconnecting; attachments are not background-queued.
- Its offline Player Room is a bounded saved snapshot, not a live replacement.

## Side-by-side

| Capability | Ministry OS | PurePress / BoardSignal |
|---|---|---|
| Public app shell | Cached shell, network-first public pages | Cached shell, network-first public pages |
| Private route HTML | Network-only; offline Account recovery route | Network-only; dedicated saved Player Room route |
| Private offline data | Citizen enquiry outbox only | UID-scoped snapshots, drafts and metadata |
| Offline citizen submission | Yes, for an already signed-in citizen; pending until sync | No equivalent Ministry enquiry workflow |
| Offline staff/admin operations | No | No; private admin/app routes remain network-only |
| Offline News articles | No verified article snapshot | Not a Ministry News equivalent |
| Connectivity detection | Browser online/visibility events; no reliable reachability probe verified | No-store same-origin connectivity probe |
| Background sync | No service-worker Background Sync handler for enquiries | No equivalent queued enquiry delivery |
| Automated offline tests | Source assertions; no end-to-end outbox behavior suite verified | Dedicated PWA/offline test suites |
| Background push | Ministry Firebase Messaging background handler configured; end-to-end registration/sending not complete | Service-worker push display/click handler present |

## Notifications — Ministry status

Implemented in source:
- `public/sw.js` imports Firebase Messaging compat scripts and `/api/firebase/messaging-sw-config`.
- The worker reads `self.__MINISTRY_FIREBASE_CONFIG__`, matching the Ministry config endpoint.
- It initializes Firebase Messaging when configuration is complete and registers `onBackgroundMessage`.
- Data-only background payloads can display a Ministry notification; click navigation defaults to `/account`.
- A failure to initialize background messaging does not prevent offline shell registration.

Not implemented or not verified:
- Citizen opt-in/explanation and browser permission flow.
- Client FCM token creation, registration, refresh, per-device storage and revocation.
- Trusted server-side Firebase Admin sender and event triggers.
- Automatic notifications for staff responses or enquiry status changes. Staff save currently explicitly says no push was sent.
- Citizen notification history/read state/preferences.
- News subscription and published/urgent news notification flow.
- Staff/admin alerts for new enquiries or operational events.
- Foreground notification UI and end-to-end delivery testing across supported browsers/devices.

Do not describe push notifications as operational end-to-end. A service-worker listener alone cannot send notifications to a citizen device. Implement recipient registration, trusted sending, deduplication, permission/opt-out, token lifecycle, history and delivery-state distinctions before claiming completion.

## Remaining offline engineering and QA

1. Add a no-store same-origin connectivity probe and explicit checking/reconnecting state; `navigator.onLine` alone does not establish that Firebase or the internet is reachable.
2. Add executable behavior tests for enqueue → reload persistence → same-UID sync, account switch, duplicate/concurrent retry, Firestore failure retention, reconnect and removal.
3. Review the unused local-unassigned outbox path. Do not silently adopt unassigned records into an account; require explicit ownership verification or remove the unused path.
4. Verify simultaneous tabs; current in-memory single-flight protection is per page runtime, with Firestore idempotency as server-side protection.
5. Real-device QA remains outstanding: install on Android and desktop, disconnect, queue, close/reopen, reconnect, confirm one Firestore record for the same UID, then verify no cross-account delivery.
6. If offline News is required, design a bounded public-only article snapshot with publication/unpublish/expiry invalidation. Never cache private newsroom/admin data.
7. Do not introduce offline admin writes without a deliberate identity, conflict-resolution and audit design.

## QA boundary

- GitHub Actions runs `52210858726` and `52210858768` passed TypeScript, lint, identity/PWA checks and production build for `320798c1f1a1b770bad712f015baad3d68359991`.
- This is CI/build evidence, not rendered phone/desktop QA.
- The connected Vercel account has no linked Ministry project/deployment record. Live deployment and live Firebase workflow QA remain unverified.
- Installed-PWA offline behavior has not been physically tested.
