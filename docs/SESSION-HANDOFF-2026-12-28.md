# Ministry OS — session handoff

**Updated:** 28 December 2026  
**Repository:** `gatshaayanda/ministry-of-labour-home-affairs`  
**Branch:** `main`  
**Current source checkpoint before this documentation commit:** `320798c1f1a1b770bad712f015baad3d68359991`  
**Golden recovery point:** `golden/ministry-os-2026-12-27` at `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7` — preserve unchanged.

## Current verified engineering checkpoint

The following changes are on `main`:
- Google sign-in falls back to Firebase redirect when a popup is blocked; redirect results are handled on the Citizen Account return path.
- Ministry service worker now reads `self.__MINISTRY_FIREBASE_CONFIG__`, matching `/api/firebase/messaging-sw-config`. A regression assertion prevents the old The Plug config identifier returning.
- Admin Briefcase handoff documentation corrected to describe the shared Firestore Ministry service catalogue integration and the remaining deployment/live verification boundary.

GitHub Actions runs `52210858726` and `52210858768` both completed successfully for source commit `320798c1`. Both passed dependency installation, TypeScript, lint, identity/PWA checks and production build.

This is CI/build evidence only. The Ministry Vercel project is not available in the connected Vercel account; no deployed build, browser rendering, staff workflow, physical phone or installed-PWA QA is claimed. The owner has not yet performed the real-device offline test.

## Notifications — exact current state

Implemented:
- `public/sw.js` imports Firebase Messaging compat libraries and the Ministry Firebase config endpoint.
- It initializes Firebase Messaging when the config is complete and registers `onBackgroundMessage`.
- Background data-only messages can display a Ministry notification; notification clicks navigate to an in-app path (default `/account`).
- Notification setup failure is isolated so it does not prevent service-worker offline registration.

Not implemented/verified:
- No citizen-facing notification opt-in/explanation and permission flow.
- No client `getToken` registration, token refresh, device registry or token revocation lifecycle was found.
- No trusted server-side Firebase Admin sender or event-triggered send for staff responses/status changes was found.
- Staff response/status save explicitly reports: “No push notification has been sent.”
- No citizen notification inbox/history/read state or notification preferences.
- No tested news subscription/breaking-news push path.
- No verified staff/admin notification path for new citizen enquiries or operational events.
- No foreground notification experience or end-to-end push delivery test was established.

Do not describe Ministry notifications as working end-to-end. Next notification work should define and implement three audiences separately:
1. Citizens: opt-in, device registration, notification history/preferences, and deduplicated updates when staff save a response or meaningful enquiry status change.
2. Staff/admin: authorised alerts for new enquiries and relevant operational events, with role/recipient targeting.
3. News subscribers: explicit opt-in and published/urgent Ministry news alerts, with expiry/unsubscribe controls.
Use a trusted server-side sender; never put Firebase Admin credentials in client code. Distinguish FCM accepted, browser displayed and user opened; do not call an accepted send “delivered”. Verify foreground/background, denied permission, unsupported browser, invalid/rotated token, duplicate event, sign-out and offline/reconnect behavior.

## Offline: what Ministry OS actually supports

### Public app shell
- Versioned Ministry shell/media caches are isolated from inherited app caches.
- Required public/offline routes and critical Next.js assets are precached for installation.
- Public navigation is network-first with bounded safe public HTML fallback.
- API responses and private routes are not cached as public content.
- Offline media is stored in bounded IndexedDB for supported service/announcement images.

### Citizen Account
- `/account` is a private/network-only route. When opened offline, the service worker redirects to `/offline/account`; it does not serve a cached private Account page.
- The offline recovery route can show the signed-in Firebase UID's locally queued enquiries and provide retry/removal. The IndexedDB outbox is UID-scoped and uses stable enquiry IDs; server-side Firestore transaction checks protect against duplicate or cross-account reuse.
- A signed-in citizen can queue an enquiry locally before Firebase delivery. The app retries on browser online and page visibility events. A stored enquiry is **not submitted/received by the Ministry** until Firebase accepts it.
- Existing enquiry drafts are also browser-local. A citizen who is not already signed in cannot complete the authenticated submission while offline; they must reconnect and sign in.
- Full Account history, live request status/staff response, profile and remote service data are not guaranteed offline. No full private Account snapshot is currently implemented.

### Admin / Ministry Briefcase
- `/admin` is private/network-only and is not served from cached private HTML.
- Enquiry register, service management, fee records and Newsroom management depend on live Firebase/Firestore access. No UID-scoped offline Briefcase snapshot or durable staff write queue was found.
- Staff should treat the Briefcase as online-only. Do not make status changes or service/news edits offline and imply they were saved.

### News
- `/news` and `/news/[slug]` are public routes whose HTML may be cached as public shell/navigation content.
- The actual article list and article body are fetched client-side from Firestore after page load. Firestore/API data is not placed into the service-worker cache, and no separate offline article snapshot was found.
- Therefore a cached News route is not proof that published articles or full article text are readable offline. News content should be treated as online-only unless a deliberate public-content snapshot strategy is implemented and tested.

## Difference from PurePress / BoardSignal offline implementation

The inspected PurePress reference is BoardSignal, not a claim that every PurePress feature works offline.

BoardSignal adds:
- UID-keyed IndexedDB stores for private snapshots, drafts and metadata, with expected-UID checks and account-switch cleanup.
- Explicit saved, timestamped, read-only snapshots for selected Player Room and social information.
- A no-store same-origin connectivity probe (`/api/boardsignal/connectivity`) and explicit checking/reconnecting states.
- Dedicated PWA/offline consistency test suites.
- A push event handler and notification click behavior in the service worker.

BoardSignal is not fully offline either:
- Its service worker keeps APIs and private admin/app/connect routes network-only.
- Its offline Player Room is a deliberately limited saved snapshot, not live data.
- Its Inbox and live messaging need a connection; unsent text drafts are not automatically sent and attachments are not queued for background upload.

**Practical difference:** Ministry currently has a durable, identity-scoped *citizen enquiry outbox* plus a public app shell. BoardSignal has a broader *read-only private snapshot/draft* layer, more explicit connectivity detection and stronger dedicated automated offline tests. Neither should be described as full offline parity with its online application.

## Remaining work and sequence

1. Continue the approved Ministry work order in `AGENTS.md`; do not skip/reorder or begin deferred production-readiness layer 6 without owner direction.
2. Complete the current offline outbox layer with a no-store connectivity probe and executable behavior tests (enqueue/reload/same-UID sync/account switch/duplicate retry/Firestore failure/reconnect/removal). Keep real device testing separate and explicitly pending.
3. Implement the notification journeys above as a scoped workstream when it is next in the approved sequence; first establish trusted sender and data/rules design.
4. Decide whether offline News needs a bounded public article snapshot. Do not cache private admin data.
5. Add a staff offline strategy only if explicitly required; it needs conflict handling, auditability and safe identity-scoped writes, not merely cached admin HTML.
6. Revisit live Vercel deployment, Firestore rules and installed-device QA only when the relevant access is available. Never claim these from source checks or GitHub CI.

## Next-chat operating instructions

Read `AGENTS.md`, this file and `docs/PWA-MINISTRY-OFFLINE-ASSESSMENT.md` first. Inspect current `main`, recent commits and CI before changing anything. Preserve the golden branch. Make one scoped change at a time; do not touch unrelated working features. Push to `main` when requested. Report source checks, CI/build, deployment, browser QA and real-device QA as separate evidence levels.


## Continuation checkpoint — 28 December 2026, 10:05 Botswana time

**Current main source:** `5d2b69c803e423f696d81ea17d63c8759306594f` — Games Room now links the exact Big Brothers landing-page racing game, GGL Space and Khoi Khoi San Impala Hunt. Routes: `/games`, `/games/big-brothers-racing`, `/games/ggl-space`, `/games/khoi-khoi-san`. Khoi Khoi San still retrieves its 3D models from external URLs.

**Current CI:** both push workflows for `5d2b69c` completed successfully. The Verify Iteration 13 job passed dependency installation, identity/PWA verification, lint and production build; the quality workflow also completed successfully. GitHub's Vercel commit status is `success`. However, the connected Vercel integration cannot resolve a linked Ministry project for this repository/commit, and the public URL could not be inspected through the available browser source. Therefore no live deployment inspection, rendered browser QA, staff workflow QA or physical-device QA is claimed.

**Golden baseline:** branch `golden/ministry-os-2026-12-27` exists at `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`. GitHub's last observed branch metadata says `protected: false`; its source is preserved, but settings-level branch protection is not enabled or manageable through the connected GitHub actions available in this session.

**Current ordered gate:** the source/documentation baseline is present, but formal repository branch protection remains outstanding. The next mandatory layer is rendered visual finishing and QA. Source-level inspection confirms the Ministry Briefcase has Overview, Citizen enquiries and Services in its local tab state, with Newsroom linked as a separate protected route; the service editor already contains fee-schedule fields and the public/citizen service catalogue uses the shared loader. These observations do not replace rendered/mobile/accessibility QA. Do not advance to authoritative fee verification until the visual gate is complete.

**Security finding requiring owner attention before using demo against real records:** `firestore.rules` defines `isDemo()` as any authenticated Firebase anonymous user. The current anonymous Demo Access flow can therefore read/update/delete documents in `serviceRequests`, write `ministryServices`, and create/update/delete `ministryNews`. Those are shared Ministry collections, not isolated demo collections. This is broader than the approved bounded demo model and risks exposure or modification of real citizen enquiries, public service records and Ministry news. No rules or Firebase deployment were changed in this continuation. Until this is isolated and deployed/verified, do not use anonymous Demo Access against real Ministry data or publish real service/news content from that mode. Keep the demo dataset synthetic.

**Owner-side dependencies still open:** enable repository branch protection for the golden branch (and preferably main) in GitHub settings; restore/confirm the correct Ministry Vercel project link/access so the exact commit and live deployment can be inspected; confirm Firebase project/rules state and arrange a synthetic-only demo dataset. Device QA remains separate from CI.
