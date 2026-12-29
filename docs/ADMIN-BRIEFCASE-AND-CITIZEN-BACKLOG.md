# Ministry OS — current implementation and QA scope

**Branch:** `main`  
**Owner:** Product owner / final reviewer

Only the following work is in scope:

1. Verified Botswana government service fees, seeded into Ministry services and shared by the Citizen Account and staff Briefcase.
2. Offline Citizen Account: saved drafts, UID-scoped enquiry outbox, cached enquiry history and safe reconnect recovery.
3. Offline Ministry Briefcase: saved staff-scoped snapshot, pending enquiry updates, reconnect synchronisation, role revalidation and audit records.
4. Citizen notifications: opt-in/out, device registration, notification history and staff-triggered updates.
5. Preserve the approved Ministry app shell and PWA identity.

## Acceptance checks

- Current and future-effective fee records display accurately in both citizen and staff views, with source, conditions and effective dates.
- Citizen drafts and queued enquiries remain on the device when offline and are never described as received until Firestore accepts them.
- Citizen history and notification history can use previously cached records offline without exposing another UID's data.
- A previously verified staff member can open the saved Briefcase shell and their own cached workspace offline.
- Staff enquiry changes made offline are visibly pending, survive reload, and synchronise only after a live role check. Successful updates are recorded in the Ministry audit log.
- Service catalogue edits remain online-only; no local edit is presented as a published service.
- Citizens can control notifications. Staff response/status changes create deduplicated account notifications and request push delivery where a device is registered.
- The approved shell, navigation, language controls, manifest and install flow remain intact.

## QA evidence required

Report source inspection, automated checks, GitHub Actions, Vercel deployment, browser behavior and physical-device testing separately. Do not claim push delivery from FCM acceptance alone. Do not ask the product owner for final QA until the exact deployed commit and build status are confirmed.
