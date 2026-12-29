# Ministry OS — owner-requested implementation scope

**Branch:** `main`  
**Purpose:** Extend the existing Ministry Briefcase and Citizen Account to support the four requested operational capabilities while preserving the approved Ministry app shell.

## 1. Verified Ministry service fees

- Seed service fee schedules from authoritative Botswana government sources and current statutory instruments.
- Preserve amount, currency, fee category, conditions, effective dates, source title/URL and verification date.
- Use the same `ministryServices.feeSchedule` data in the public service catalogue, Citizen Account and staff Briefcase.
- Keep current and future-effective rates distinct. Do not activate future rates early or invent missing fees.

## 2. Offline Citizen Account

- Preserve the existing UID-scoped enquiry outbox and saved drafts.
- Keep queued, synchronised and server-confirmed states distinct.
- Provide safe recovery after reload/reconnect and prevent account switching from exposing another citizen's local records.
- Make the approved public shell and necessary citizen recovery journey available offline.

## 3. Offline Ministry Briefcase

- Provide staff with a useful offline operational view based on a clearly timestamped, UID-scoped local snapshot.
- Keep private staff/citizen records out of shared public caches.
- Queue permitted staff changes locally with stable operation IDs and explicit pending status.
- On reconnect, revalidate staff identity and role, apply changes safely, detect conflicts and retain an audit trail.
- Never show a local-only change as saved to Ministry records.

## 4. Citizen notifications

- Provide an explicit opt-in and opt-out control in Citizen Account.
- Register and maintain per-device FCM tokens through authenticated server endpoints.
- Send a citizen update after an authorised staff member saves a meaningful enquiry status or response change.
- Deduplicate events, remove invalid tokens and store a citizen-readable notification record.
- Distinguish FCM acceptance from browser display and citizen opening. Do not claim delivery without evidence.

## 5. App shell preservation

Keep the approved Ministry shell, navigation, visual identity, language controls and PWA installation behavior. Extend the existing journeys; do not create a separate prototype or unrelated redesign.

## Acceptance evidence

For each change, report the exact commit, changed paths, executable checks and CI/build results. Report deployment, browser rendering and physical-device testing separately. The owner performs final product QA.
