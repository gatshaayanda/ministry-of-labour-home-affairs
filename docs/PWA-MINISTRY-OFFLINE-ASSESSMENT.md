# Ministry OS — offline/PWA review against PurePress

**Inspection date:** 28 December 2026  
**Repositories inspected:** `gatshaayanda/ministry-of-labour-home-affairs` and `gatshaayanda/purepress`  
**Scope:** source-level review of service workers and Ministry Citizen Account enquiry outbox. No physical-device offline interaction test is implied by this record.

## What Ministry OS already does

- Uses a versioned shell cache (`ministry-os-shell-v4`) and media cache (`ministry-os-media-v4`).
- Pre-caches the public homepage and `/offline` fallback as required shell pages, plus the static JS/CSS assets discovered from the public shell HTML.
- Uses a network-first navigation strategy for safe public HTML; cache writes exclude responses marked private/no-store, cookie/auth vary, set-cookie, sensitive query values, authorization-bearing requests and non-same-origin responses.
- Keeps private navigation routes (`/account`, `/requests`, `/orders`, `/admin`, `/invite`) network-only and uses the offline fallback on connection failure rather than rendering cached private pages.
- Excludes `/api/` from service-worker caching.
- Bounded caches and limited approved image hosts; updates wait for the user-visible refresh action.
- Offline route is bilingual at the shell level and explains that a draft can be retained on-device.

## PurePress reference characteristics inspected

PurePress BoardSignal's `public/sw.js`:
- Has explicit versioned shell/static/public cache groups.
- Pre-caches its named offline pages and required hashed Next assets.
- Excludes API responses from Cache Storage.
- Keeps admin, app, connect, player-room and share navigation network-only with offline fallbacks; public HTML is network-first with a public-cache fallback.
- Cleans only its own namespaced obsolete caches on activation.
- Has a domain-specific Player Room continuity behavior and existing push handler; these are BoardSignal features, not Ministry requirements.

The Ministry worker already matches the important privacy principle (private routes/API responses are not cached) and offers more guarded public HTML caching plus bounded media handling. PurePress’s app-shell implementation is a useful engineering reference, not a requirement to copy its product-specific features.

## Ministry enquiry offline gap — item 3

Current source inspection of `src/lib/ministry-citizen-cloud.ts` and Citizen Account:
- Enquiry queue is persisted in `window.localStorage` under `ministry:citizen-request-outbox:v1`, capped to the last 100 records.
- The queue record includes citizen name, email, phone and free-text message. It is not bound to the Firebase UID that authored it.
- The sync operation uses whichever non-anonymous Firebase user is currently signed in. Thus a queued enquiry may be submitted under a different citizen account if the user changes accounts on that device before sync.
- Local duplicate avoidance checks request IDs; Firestore uses that ID and checks an existing document’s `citizenId` to avoid rewriting a request belonging to another UID. The outbox has no durable server-confirmed status or explicit account ownership key.
- The primary Ministry submit flow currently blocks while offline and tells the citizen to reconnect. Queue/recovery is therefore not yet an end-to-end offline submit journey.
- Existing retry retains records after a failure and sync is single-flight in the current page runtime; those are useful starting points.

## Required item 3 completion

Keep this work deferred until the ordered QA/fees/guide/Setswana layers have been completed. Then implement and test:
1. Durable IndexedDB outbox with schema/version migration and bounded records; retain drafts/enquiries after tab closure and worker/page reload.
2. Bind each queued request to the Firebase UID and auth state that initiated it. Never sync a record under a different citizen; provide a clear safe recovery path if account changes.
3. Idempotency key persisted with the request and used in Firestore transaction/creation semantics; protect against concurrent retries and duplicate submission.
4. Explicit queued/syncing/synced/needs-action states, with retry/recovery controls and accurate citizen feedback.
5. Offline-first enquiry submission path, while preserving Google sign-in requirements and existing Firebase CRUD behavior.
6. Reconnect triggers (online event and safe app resume) plus manual retry; make sync single-flight across tabs where supported.
7. Keep personal enquiry content out of public caches and service-worker caches. Avoid storing unnecessary PII; protect device-local records and offer removal/recovery.
8. Automated tests for offline creation, reload persistence, account switch, duplicate/concurrent sync, network failure, reconnect recovery, signed-out state and deletion.
9. Real Android/mobile installed-PWA and desktop browser test: network cut, queue, reload, reconnect, correct account, one Firestore record, accurate UI.

## QA status

This is a source inspection and comparison only. No rendered phone/desktop offline session, Firestore emulator/concurrent duplicate test or deployed PWA interaction test has been run as part of this review.
