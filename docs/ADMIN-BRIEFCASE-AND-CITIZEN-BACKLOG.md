# Ministry OS — Admin QA gate and remaining Citizen Account backlog

Updated: 26 December 2026  
Owner: Product owner / final reviewer  
Current branch target: `main`

## Working rule for the next sessions

Finish and verify the Ministry Briefcase before starting the Citizen Account backlog below. Do not ask the product owner to QA until the exact deployed commit is confirmed, CI/build passes, and the staff workflows have been checked against the configured Firebase project. A successful source guard is not live Firebase QA.

## Admin Briefcase scope to complete and QA first

The Admin Briefcase is the next active workstream. Its intended areas are Overview, Citizen enquiries, Services and Newsroom.

### Enquiry lifecycle contract

- `submitted` is the stored legacy status and is displayed to staff/citizens as **Received**.
- `in_review` is displayed as **Reviewing**.
- `accepted` is displayed as **Accepted**.
- `closed` is displayed as **Closed**.
- A citizen may delete their own request only while it remains `submitted` / Received. This must be enforced by Firestore rules, not merely by hiding a button. Once staff move it to Reviewing or Accepted, direct citizen deletion is no longer allowed.
- For requests already in Reviewing or Accepted, a citizen can later submit a withdrawal request. Staff must see and decide that request; it does not erase the Ministry record.
- Staff can save a response message with the status. The citizen-facing display and notifications for those responses are a later Citizen Account task; do not claim a notification is sent just because a response is stored.
- Do not silently change legacy request statuses or delete citizen records during migration.

### Admin QA checklist (must pass before owner is asked to QA)

1. Individually provisioned staff Google account signs in; unprovisioned Google account is denied.
2. No shared operations word or shared temporary owner UID can create/grant a staff identity.
3. Overview counts and recent enquiries reflect Firestore records, not fabricated metrics.
4. Enquiry register loads all records and displays citizen details, service, message and reference.
5. Staff can transition Received → Reviewing → Accepted → Closed and refresh without losing the saved state.
6. Staff can save/edit a response message; the response persists after refresh.
7. A withdrawal request (when later wired from Citizen Account) is visible and staff can resolve it without deleting the original record.
8. Service add/edit/archive operations use the same schema consumed by the public service directory; verify the public result after each operation.
9. Newsroom draft/publish/unpublish flows work and only published items appear publicly.
10. Mobile and desktop layouts have no clipped controls, overflow or unreadable text.
11. Firestore rules are deployed to the Firebase project used by the live app. Repository rules and deployed rules must be compared; a repository change alone does not deploy rules.
12. CI, production build and Vercel deployment are green for the exact commit. Report source, CI, deployment and live QA separately.

## Citizen Account work — explicitly deferred until Admin QA is accepted

Do not start these items before the product owner completes Admin QA and gives feedback.

### C1. Enquiry management and withdrawal
- Add Delete request for a citizen's own Received (`submitted`) request only, with confirmation and clear permanent-delete wording.
- Firestore rule must permit owner deletion only when the existing record belongs to the caller and its current status is exactly `submitted`. No owner updates that can alter status, citizenId, service or staff response.
- After staff move the request to `in_review` or `accepted`, hide/disable direct delete and show Request withdrawal instead.
- Persist withdrawal requests as a controlled citizen-owned field or subcollection with validation; staff can see the request, record decision and retain the original enquiry.
- Handle race conditions: if staff changes status between citizen loading and delete, Firestore must reject deletion and the UI must explain that the request has moved into review.

### C2. Citizen notifications
- Replace the legacy Plug `sourcingRequests` notification route with Ministry-specific response/status events.
- Add explicit notification opt-in, permission explanation, device registration and token lifecycle (refresh/revoke).
- Add a safe server-side Firebase Admin sender; never expose service-account credentials to the client.
- Send notifications when staff saves a citizen response or meaningful status change. Avoid duplicate sends and do not claim delivery where FCM only accepted a send request.
- Add a test notification action for the signed-in citizen and a clear in-account notification history/read state.
- Verify foreground, background, denied permission, unsupported browser, token invalidation and offline/reconnect behavior.

### C3. Ministry News Centre engagement
- Add a News Centre entry point inside Citizen Account; keep public `/news` available without sign-in.
- Citizens can open published Ministry articles, like/unlike and comment while signed in.
- Enforce ownership and published-article access in Firestore rules; prevent citizens from changing other users' reactions/comments.
- Add moderation controls and a staff process for hiding/removing inappropriate comments; preserve auditability.
- Do not use sample newsroom cards as official news or count placeholder content as engagement.

### C4. Khoi Safari / Botswana heritage offline experience
- Inspect and clone the actual Khoi Safari game from `gatshaayanda/admin-hub-games`, preserving its working movement/game mechanics and adapting Ministry OS navigation/identity.
- Inspect asset formats, licensing and runtime dependencies. Replace remote-only human/impala model dependencies with locally bundled/licensed assets or a fully functional procedural fallback.
- Make the game route, JS chunks, styles, models, textures, audio (if any) and essential data available offline through the Ministry service worker. Test after a cold offline launch, not merely from an already-open tab.
- Add a Botswana heritage learning layer with accurate, reviewed short stories/facts and sources. Keep game fiction clearly distinguished from documented history; do not invent cultural or historical claims.
- Test mobile controls, screen bounds, orientation, performance and offline recovery.

## Session handoff protocol

At the start of each future session, read this file and `AGENTS.md`. Inspect current `main`, recent commits, Actions and Vercel status before continuing. Update this document and the matching `AGENTS.md` pointer whenever scope, decisions, QA status or outstanding tasks change. Never mark a task complete without evidence.


## Staff account provisioning prerequisite

The Briefcase now requires individual Google sign-in and a matching Firestore `admins/{Firebase Auth UID}` document with `role` set to `owner`, `admin` or `staff`. Provision this document out-of-band in the Firebase Console or trusted Admin SDK; client rules intentionally deny self-provisioning. Never reuse the legacy `the-plug-temporary-operations` UID. If the product owner's Google UID is not yet provisioned, staff sign-in will correctly be denied until that one-time setup is completed.


## Current implementation findings — do not mark Admin complete yet

- The Briefcase enquiry register now supports Received, Reviewing, Accepted and Closed, plus saving a staff response. A saved response is only stored in Firestore; citizen display and notifications remain deferred.
- Shared operations-word authentication has been disabled. The gate now requires an individually provisioned Google UID in `admins/{uid}` and explicitly rejects the legacy shared `the-plug-temporary-operations` identity.
- **Service catalogue source integration is implemented:** the shared `loadMinistryServiceCatalogue()` loader merges published/active Firestore `ministryServices` records over the bundled Ministry preset and is consumed by both the public homepage and standalone Citizen Account. Draft/archived/inactive records are excluded and the bundled catalogue remains the fallback. Live add/edit/archive behavior still requires the Ministry Firestore public-read rule to be deployed and verified against the live Firebase project.
- Firestore rules in the repository still grant request update/delete only to admins. The citizen-owned Received-only delete rule is a deferred C1 task and must be added with the citizen UI after Admin QA, then deployed to Firebase and tested. Do not tell the owner deletion is active yet.
- **Latest source/CI checkpoint (28 December 2026):** `main` includes commit `4dd3da164b82e66534672b5beb9bfc69ef8ebffa`. Both GitHub Actions workflows for that exact commit completed successfully, including TypeScript, lint, identity/PWA checks and production builds. The connected Vercel account has no linked Ministry project/deployment record for this repository, so live deployment and staff workflow QA remain unverified. Do not ask the owner to QA yet.


## Follow-up implementation — 26 December 2026

The standalone Citizen Account My services catalogue now merges the bundled Ministry preset with staff-managed Firestore `ministryServices` records. Published/active records override the matching preset; archived/draft/inactive records are excluded; Firestore failure leaves the bundled catalogue available. The `ministryServices` Firestore rule was changed to allow public reads because this collection contains public service-directory content, while all writes remain admin-only. This rules change must still be deployed to Firebase before the live catalogue can be verified. Confirm the public homepage directory separately; the integration just added is for the standalone `/account` catalogue.


## Homepage concise design and announcement behavior — 27 December 2026
- Homepage order: masthead, optional compact alert strip, compact editorial Ministry News feature, four task/category cards, search and full catalogue.
- News Desk alert controls: article checkbox, info/urgent style and optional expiry date. Published articles only; unpublish or expiry removes alert. Dismissal is local to browser.
- Owner QA should check publish/unpublish, expiry, dismiss/reload, article links, compact header, category navigation and no sample placeholders.


## Citizen Account design continuity and shared catalogue — 27 December 2026
- The standalone Citizen Account carries the homepage Ministry masthead and compact editorial heading treatment rather than a separate oversized decorative hero.
- The four citizen categories retain the exact homepage labels and plain-language descriptions. The selected category is carried through `/account?topic=...`, highlighted in the account category cards and used as the service-directory heading and breadcrumb.
- Service detail uses the selected citizen-facing category rather than exposing the internal industry label as the primary breadcrumb. Enquiry and account workflows remain unchanged.
- Homepage and standalone Citizen Account use the shared `src/lib/ministry-service-catalogue.ts` loader and category mapping. The loader merges published/active Firestore `ministryServices` records over the bundled preset, excludes archived/draft/inactive records, and falls back to the bundled catalogue if Firestore is unavailable.
- Verify on deployment that the Firestore public-read rule is active; compare homepage and account service names, categories, publication state and media after staff add/edit/archive. Firebase rules deployment and live Firestore verification remain separate from a GitHub source commit.


## Product-owner decision update — Ministry Briefcase demo access and design — 27 December 2026

The approved direction is now [docs/MINISTRY-BRIEFCASE-DESIGN-DIRECTION.md](./MINISTRY-BRIEFCASE-DESIGN-DIRECTION.md). This update supersedes the earlier requirement that Google sign-in be the only immediate demonstration path.

- Demo access must work end-to-end for the Briefcase using clearly labelled synthetic demo records.
- The owner authorizes narrowly scoped demo access/rules changes if needed, not blanket public access to live citizen/staff collections.
- Keep `citizens`, `serviceRequests`, `appointments`, `queueEntries`, `staffTasks`, `referrals`, `auditLogs`, `citizenNotifications` and `admins` protected from unauthenticated demo access.
- Prefer an isolated demo namespace with narrowly scoped authorization. If an app-visible demo password/flag cannot be securely distinguished by Firestore rules, use constrained Firebase Anonymous Authentication or a separate demo Firebase project. Never trust a client-side flag as a security boundary.
- Future official staff authentication may be Google or another Ministry-approved provider; do not couple the Briefcase workflows to Google alone.
- The Briefcase design direction is Data-dominant with Quiet/Civic Editorial continuity, and its four work areas are Overview, Citizen enquiries, Service directory and Newsroom.
- No implementation or live Firebase rules deployment is implied by this documentation commit. Inspect current source and deployed rules before implementation.


## Session handoff — 28 December 2026

The current authoritative continuation note is [docs/SESSION-HANDOFF-2026-12-28.md](./SESSION-HANDOFF-2026-12-28.md). It supersedes older checkpoint SHAs and records the exact notification and offline capability boundaries. Read it together with [docs/PWA-MINISTRY-OFFLINE-ASSESSMENT.md](./PWA-MINISTRY-OFFLINE-ASSESSMENT.md) and `AGENTS.md` before the next change.

- Current source checkpoint entering this documentation update: `320798c1f1a1b770bad712f015baad3d68359991`; both GitHub Actions workflows passed TypeScript, lint, identity/PWA checks and production build.
- Ministry background Firebase Messaging listener/configuration exists, but citizen token registration/opt-in, trusted server sender, staff-response/status triggers, notification history, news subscription and end-to-end delivery QA are not complete. Saving a staff response does not send a push.
- Citizen Account supports a UID-scoped IndexedDB enquiry outbox and offline recovery screen for an already signed-in citizen. Full Account history/profile/live request updates are not available offline. Staff Briefcase is network-only. News route shells may be cached, but article content is fetched from Firestore and is not an offline snapshot.
- PurePress/BoardSignal has broader UID-scoped read-only snapshots/drafts, a no-store connectivity probe and dedicated offline tests; it is not fully offline either. Its private admin routes and live messaging still need a connection.
- No live deployment, rendered browser, installed-app or physical-device QA is claimed. Preserve the golden recovery branch unchanged.


## Superseding continuation checkpoint — 28 December 2026

The latest main source checkpoint is `5d2b69c803e423f696d81ea17d63c8759306594f`. Both GitHub push workflows completed successfully for this commit, including TypeScript, lint, identity/PWA checks and production build. GitHub reports a successful Vercel commit status, but the connected Vercel integration cannot resolve the Ministry project and live rendered/device QA remains unverified. The exact golden branch still exists at `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7`, but GitHub previously reported `protected: false`; settings-level branch protection remains an owner-side action.

A source-level rules issue must be addressed before anonymous demo use with real Ministry records: `isDemo()` matches any Firebase anonymous user, while `serviceRequests` permits demo reads/updates/deletes, `ministryServices` permits demo writes and `ministryNews` permits demo writes. The anonymous demo flow is therefore not isolated from shared Ministry data. Do not use it against real enquiries or publish real service/news content from demo mode. No Firestore rules deployment or live Firebase verification is claimed. See the current session handoff for the full finding and ordered QA gate.
