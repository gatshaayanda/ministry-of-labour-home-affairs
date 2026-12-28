# Ministry OS — adapted staff Briefcase roadmap

Updated: 28 December 2026  
Owner: Product owner / final reviewer  
Target: `main`

This roadmap adapts the relevant MediCour Owner Briefcase capabilities to Ministry OS. It is an extension of the existing Ministry Briefcase plan—not a replacement, a separate prototype, or permission to redesign unrelated areas. Read this with `AGENTS.md`, `docs/ADMIN-BRIEFCASE-AND-CITIZEN-BACKLOG.md`, and the current session handoff.

## Product rule

Integrate these capabilities into the existing Ministry Briefcase areas and citizen/public journeys. Preserve the current Briefcase foundation: **Overview, Citizen enquiries, Service directory, Newsroom**. Extend those areas and add operational sections only where they naturally fit. Use real shared, role-protected Ministry records; do not transplant MediCour's browser-local demo ledger, counters, business Store, or business-specific concepts.

The existing mandatory work order in `AGENTS.md` remains authoritative. This roadmap records product scope and acceptance intent; it does not silently reorder that work order. Before implementation, inspect current main, source, Firestore schema/rules, current deployment state and existing requirements. Work one scoped layer at a time.

## Adapted capabilities and integration points

### 1. Overview — operational dashboard
The existing Overview should surface useful, sourced-at-runtime Ministry operations:
- Incoming citizen enquiries and items awaiting first review.
- Enquiries by real lifecycle status and active processing workload.
- Staff currently signed in/on shift, where the viewer's role permits.
- Department/service availability signals and upcoming configured changes.
- Fee activity summaries from the authoritative Ministry fee/payment records.
- Actionable staff notifications and recent auditable events.

Every metric must identify its data source/period and distinguish zero from unavailable/loading/error. No seeded/fake analytics presented as live.

### 2. Citizen enquiries — processing workflow
Continue the existing Received → Reviewing → Accepted → Closed workflow, response records and withdrawal handling. Enquiries, assignments, staff actions, response and citizen-visible status must persist to protected shared data and remain traceable. Staff updates should flow into the citizen's Account Activity. Push/email delivery is a separate integration and must not be claimed merely because an update was saved.

### 3. Service directory — service catalogue, processing fees and financial records
Adapt MediCour's Money/records concepts to Ministry processing fees:
- Admin-authorised service fee records associated with the same service catalogue used publicly.
- Amount, currency, fee type/category, effective-from/to dates, source/authority reference, publication state and change audit history.
- Citizen-facing service details show the current published fee and relevant conditions from that same authoritative record; no divergent duplicate fee tables.
- Financial operations should support genuine fee/payment records, receipts/references, collected/outstanding/reconciliation views and useful service/time-period breakdowns **only when an authorised payment/collection source is connected**.
- Distinguish fee prescribed/quoted, payment recorded, collected, outstanding, waived/refunded and reconciled states as applicable to the verified process. Do not label an enquiry or fee amount as money received without evidence.
- Verify fee amounts, categories and effective dates against authoritative Botswana government sources before publishing. No invented fee values, simulated payments or claims of payment gateway integration.

### 4. Staff identity, access and shifts — secure staff operations
Adapt MediCour's sign-in/shift concept for Ministry staff:
- Individual, provisioned staff identities and role/department-aware access; never shared credentials or client-side role flags as a security boundary.
- Auditable sign-in/sign-out and shift start/end events, timestamps, duration and session expiry. Use server-authoritative timestamps and enforcement for production records; browser timers alone are not attendance evidence.
- “Who is logged in/on shift” visibility restricted by staff role and operational need. Staff should see their own shift details; managers/admins may see permitted team-level attendance.
- Track access and shift history in protected records with retention and privacy rules determined by the Ministry. Do not expose staff attendance, private identifiers or shift duration to citizens.
- Current demo access must remain explicitly isolated from actual staff attendance and real operational metrics.

### 5. Availability — one shared signal across staff, landing page and citizen journeys
Adapt the owner-controlled Available / Limited / Unavailable state into Ministry/department/service availability:
- Authorised staff set availability with a reason/notice, affected department/service, start time, optional expected restoration/next update, and expiry/clear action.
- Citizens see the approved, current signal on the public landing page and relevant My services/service details before proceeding. Keep wording understandable and accessible; state text accompanies colour.
- The Briefcase Overview shows the same source state and who/when last updated it, according to permissions.
- A signal must not imply a service is legally closed or an official operating-hours guarantee unless that status is authorised and sourced. Expired notices clear predictably; audit changes.
- Do not create separate, conflicting public and admin availability values. Public views use a safe projection of the shared authoritative record.

### 6. Newsroom — public communication
Retain draft, publish, unpublish and expiry controls. Public citizens (including signed-out visitors) see only published, currently valid news/alerts. News alerts and service availability notices should remain distinct content types, with their source, scope and expiry clear. Record staff authorship and publication changes.

### 7. Notifications — staff and citizen event journeys
Build on the existing Briefcase and Citizen Account:
- Staff alerts for newly received enquiries, assignment/workload events, fee/payment events where connected, availability changes and other configured operational events.
- Citizen alerts for meaningful enquiry status changes and staff responses; future news subscriptions only as a separately scoped feature.
- Explicit citizen opt-in, token/device registration and revocation, trusted server-side sender, duplicate prevention, notification history/read state, and foreground/background handling.
- Notifications must reflect persisted events; sending/acceptance/delivery are different states. Never claim a push was sent or delivered without evidence. In-app Activity remains the durable record.

### 8. Insights — real operational analytics
Adapt MediCour's analytics into permission-aware Ministry insights:
- Sign-in and shift/attendance patterns, within authorised visibility.
- Enquiry volume, backlog by status/service/department, processing durations and response activity.
- Published service fee/payment totals and reconciliation indicators only from genuine records/connected sources.
- Availability history and operational service activity.
- Period filters and clear metric definitions; account for incomplete data and timezone.
- Do not expose citizen-identifying information in aggregate dashboards unless necessary and authorised. No browser-local visit counters, invented conversion rates, fake infrastructure consumption or simulated performance metrics presented as Ministry analytics.

## Data, security and honesty acceptance criteria

- Establish one documented source/schema for each concept (fee, payment/collection, staff/shift, availability, enquiry event, notification and metric); public/admin projections must use the same underlying record where applicable.
- Enforce role and ownership in Firestore rules and/or trusted server APIs, not just hidden controls. Protect citizens, staff identity, attendance, financial records, audit logs and notifications.
- Preserve an audit trail for privileged changes (who, what, when, old/new value where appropriate).
- Separate demo namespace and sample records from live Ministry data and analytics. Demo data never contributes to real operational dashboards.
- Do not claim production-secure attendance, official financial reconciliation, payment integration, push delivery, live availability or live analytics until configuration, backend/rules and end-to-end tests confirm them.
- Staff Briefcase remains online-only unless a separately approved safe offline strategy with identity scoping, conflict handling and auditability is implemented. A cached shell is not offline case processing.
- Acceptance requires source review, typecheck/lint/build and relevant automated tests, Firebase rules/schema verification, deployed exact-commit verification, and browser/device QA. Report each evidence layer separately.

## Next-chat instruction

When resuming this roadmap, inspect `AGENTS.md`, this document, the Admin Briefcase backlog and current session handoff; then inspect the actual `main` implementation and current CI/deployment. Continue the existing owner-directed work order and current QA gate. Do not independently start all roadmap features at once or alter unrelated Citizen Account/PWA/game behavior.
