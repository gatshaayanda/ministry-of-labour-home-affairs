# Ministry OS — active implementation handoff

**Repository:** `gatshaayanda/ministry-of-labour-home-affairs`  
**Branch:** `main`  
**Golden recovery point:** `golden/ministry-os-2026-12-27` at `fe4b6bb547a4327dfa11262c2863a8d11c6a9ef7` — preserve unchanged.  
**Current owner scope:** verified service fees, offline Citizen Account, offline Ministry Briefcase, citizen notifications, and preservation of the approved app shell.

## Current source state

- The existing Ministry service preset contains sourced fee schedules and future-effective fee records. The public catalogue and Briefcase already use the shared service fee schedule shape. Keep fee amounts tied to authoritative Botswana sources and do not activate future-effective rates early.
- The public app shell, bundled service guide, local drafts, saved services, UID-scoped enquiry outbox and dedicated offline recovery route support citizen offline use. Citizen enquiry history falls back to Firestore's persistent local cache while offline; live staff responses and new server data still require connectivity.
- The Ministry Briefcase now has a staff-UID-scoped local snapshot of the service directory and enquiry register, a local pending enquiry-update outbox, visible pending states, reconnect replay, and a fresh online staff-role check before replay. The approved empty `/admin` shell is precached; private records are never put in the shared shell cache. Service catalogue edits and destructive actions remain online-only.
- Citizen notification delivery has now been connected in source: authenticated citizens can opt in/out and register device tokens; the staff enquiry-save path calls a trusted server endpoint which checks staff authorisation, records a deduplicated citizen notification and submits push messages to registered devices. This requires configured Firebase Admin credentials and a public VAPID key. FCM acceptance is not proof of browser display or user receipt.
- The existing Ministry shell, service worker and PWA identity are to be preserved.

## Latest implementation changes

Citizen notification paths added:
- `src/app/api/notifications/citizen/register/route.ts`
- `src/app/api/notifications/citizen/request-updated/route.ts`
- `src/components/MinistryCitizenNotifications.tsx`
- `src/app/account/page.tsx` — notification controls in the Citizen Account profile.
- `src/app/admin/MinistryBriefcase.tsx` — sends update request after staff saves an enquiry response/status.

The notification feature is source-implemented but not yet verified by CI, deployed Firebase credentials, browser permission flow or physical-device push testing.

## Immediate remaining work

1. Finish offline Ministry Briefcase read access and safe queued staff changes, scoped to the authenticated staff UID and role.
2. Verify the full Citizen Account offline path and reconnect behavior.
3. Run repository checks and GitHub Actions for the current main head; fix only failures introduced by this scoped work.
4. Verify citizen notification opt-in, opt-out, staff event authorization, duplicate suppression, FCM acceptance and actual device display when configuration and device access are available.
5. Verify the existing fee schedules against current official Botswana sources and ensure current/upcoming rates display correctly in both citizen and staff views.

## QA reporting

Separate source inspection, automated checks, CI/build, deployment, browser rendering and physical-device QA. Do not claim a check that was not run and observed. The product owner performs final app QA.
