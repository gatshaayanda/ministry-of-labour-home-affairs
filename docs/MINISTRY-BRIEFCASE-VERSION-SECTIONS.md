# Ministry OS — Briefcase version sections

## Purpose

The product owner supplied saved app-shell/Briefcase screens as the feature and information-architecture reference. Ministry OS should carry equivalent versioned, clearly grouped staff workspace sections, adapted to Ministry operations—not copy MediCour business wording or local-demo claims.

This is a requirements record. It does not state these sections are already implemented or that every dataset is cloud-shared. Implementation and QA status must be recorded against the relevant release.

## Ministry Staff Briefcase — section map

### Version 1 — Operational overview
- Staff greeting and Ministry workspace masthead.
- Staff access/session context, preserving the existing access mode.
- Service and enquiry at-a-glance summary, needs-attention queue, status mix and next-action shortcuts.
- View citizen-facing services and Citizen Account journeys.
- Existing demo access entry and CRUD behavior remain intact.

### Version 2 — Citizen enquiries and service delivery
- Submitted citizen enquiries and service requests.
- Review queue, assignment/ownership, status lifecycle, notes and records.
- Service-specific journey context and citizen communication history.
- Identity-safe, traceable actions; counts derived from actual records.

### Version 3 — Fees and administrative records
- Ministry fee schedule and service fee records.
- Amount/currency, category, effective-from/to dates, official source citation/URL and verification date.
- Public service fee information and staff records consume the same structured service data.
- Fee change history and source audit fields.
- Official Botswana sources; distinguish current from future-effective schedules.

### Version 4 — Ministry newsroom and public notices
- News/announcements authored and maintained by staff.
- Publish, update, unpublish and remove workflows as supported by current CRUD.
- English and Setswana title, summary and article-body fields.
- Public newsroom and alert surfaces reflect the same saved records.

### Version 5 — Staff notes and handover
- Private staff notes or handover records, if introduced within agreed scope.
- Notes are not citizen-visible by default.
- Access, ownership and persistence follow the Ministry staff data model.

### Version 6 — Performance and operational insight
- Enquiry volumes, lifecycle status, service activity and publication activity from actual Ministry records.
- Metric time windows and source definitions.
- Recorded facts separated from derived indicators.
- No invented telemetry or local-only counts presented as institution-wide data.

### Version 7 — Staff controls and records
- Staff access/session controls and role-appropriate actions within the existing access model.
- Service catalogue management, fee editing and newsroom CRUD.
- Export/print and source attribution where supported.
- Settings/access changes/audit trail only as implemented and scoped.

## Citizen-facing app shell and journeys

- Ministry service directory and category/topic selection.
- Service details, requirements, fees and effective dates.
- Citizen Account: overview, submitted enquiries, status, activity and profile.
- Ministry service guide routing to correct service/account journeys.
- News and public notices.
- Offline page, saved public shell and safe reconnection.
- English/Setswana across forms, errors, statuses, install guidance and offline states.

## Version/release presentation

- Version labels identify coherent app releases/sections; they do not imply separate deployed applications.
- Keep release notes for meaningful scope, data-model, interface or PWA changes.
- Record commit, CI/build result, deployment status and device/browser QA separately.
- Do not add prototype, pending-approval or caveat-led banners to citizen-facing Ministry presentation.
- Item 6 (production-readiness boundary) remains deferred until explicit product-owner direction.

## Product-owner reference screens

The supplied reference shows compact app-shell navigation, saved app-shell state, a Briefcase workspace, grouped overview/customer-jobs/money/notes/insights sections, session controls, status mix, expenses/receipts, offers and activity. Ministry OS adapts that sectioning to citizen services, enquiries, administrative fees, public newsroom and staff operations. Store rewards, business expenses, business currency, storefront and business jobs are not carried over literally.
