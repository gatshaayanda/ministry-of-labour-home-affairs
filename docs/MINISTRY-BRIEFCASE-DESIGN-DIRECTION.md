# Ministry OS — approved shell and Briefcase behavior

**Status:** Approved direction  
**Applies to:** Public Ministry website, Citizen Account and Ministry Briefcase.

## Preserve the existing app shell

Keep the approved Ministry identity, masthead, navigation, language controls, PWA manifest, install behavior and established visual language. Extend the existing surfaces; do not replace them with a new prototype or unrelated redesign.

## Ministry Briefcase

Retain the existing staff workspace and its current navigation. It must support:

- A saved, staff-UID-scoped offline snapshot of the service directory and citizen enquiry register.
- Clear connection and snapshot timestamps.
- Enquiry status and response updates that can be queued offline and shown as pending.
- Reconnect synchronisation that revalidates the staff role, records an audit entry and only then clears the pending operation.
- Citizen notification requests after meaningful staff changes have been accepted by Ministry records.
- Read-only offline service information; service edits and destructive actions require a live connection.

## Citizen Account

- Keep the existing Citizen Account shell and service journeys.
- Retain local drafts and the persistent UID-scoped enquiry outbox.
- Show queued versus Ministry-confirmed enquiry states accurately.
- Use cached enquiry and notification history when offline.
- Provide citizen notification opt-in/out and recent notification history.

## Shared Ministry fee data

Use the same structured `feeSchedule` on Ministry service records in the public service catalogue, Citizen Account and Briefcase. Preserve BWP amount, fee kind, conditions, effective dates, source title/URL and verification date. Distinguish current and future-effective rates.

## Data and access

Private citizen and staff records must remain scoped to the authenticated UID and authorised staff role. Offline local data is not proof of server acceptance. Never fabricate service fees, enquiry records, operational counts or notification delivery.
