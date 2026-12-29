# Ministry OS — saved app shell and required capabilities

The accepted Ministry app shell is the product foundation. Keep its current identity, navigation, Citizen Account and Ministry Briefcase surfaces, language controls, PWA manifest and install flow intact.

## Citizen Account

- Ministry service directory with source-backed service fee information.
- Saved enquiry drafts and UID-scoped offline enquiry outbox.
- Cached enquiry history and clear queued / submitted / status states.
- Citizen notification preferences and recent notification history.
- Offline recovery and reconnect retry without exposing another citizen's records.

## Ministry Briefcase

- Existing Overview, Citizen enquiries, Services and Newsroom shell/navigation.
- Offline snapshot of services and enquiries scoped to the signed-in staff UID.
- Local pending enquiry status/response updates with explicit pending state.
- Reconnect replay after staff-role revalidation.
- Audit records for accepted staff enquiry changes.
- Citizen notifications requested after meaningful updates are accepted.
- Service catalogue edits and destructive operations remain online-only.

## Shared fee schedule

Citizen and staff views consume the same `ministryServices.feeSchedule` records. Each record includes the fee category, kind, BWP amount where fixed, conditions, effective dates, authoritative source and verification date. Do not guess missing fees or activate future rates early.

## Verification and release record

A release record must identify the exact commit, automated checks, CI/build result, deployment result and separate browser/device QA. A code push or FCM acceptance is not proof of successful deployment or device delivery.
